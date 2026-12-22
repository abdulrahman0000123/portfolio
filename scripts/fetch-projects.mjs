// Collects portfolio projects from GitHub at workflow / build time.
//
// Sources
//  1. Own repos: topic `showcase` OR listed in config.include.
//  2. Public repos of others where the user has a merged PR.
//  3. Repos the user collaborates on / belongs to via an org (needs a user PAT in GITHUB_TOKEN):
//       - public ones  -> shown with real name + link
//       - private ones -> NEVER shown by name. They are grouped by config.contributed.groups[].match
//         (substring of the repo name) into generic cards; the tech stack is auto-detected from the
//         repos' languages, root files and package.json. Unmatched private repos are only counted
//         in one "more private projects" card. config.contributed.hide removes repos entirely.
//  4. config.extra: manual entries.
//
// SECURITY: this file runs in a PUBLIC repo's CI logs. Never log repo names or API paths.
//   Local discovery (prints to YOUR terminal only):
//     $env:GITHUB_TOKEN = Read-Host "Paste token"; node scripts/fetch-projects.mjs --discover
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const profile = JSON.parse(await readFile('src/data/profile.json', 'utf8'));
const config = JSON.parse(await readFile('src/data/projects.config.json', 'utf8'));
const user = profile.github;
const token = process.env.GITHUB_TOKEN;
const discover = process.argv.includes('--discover');
const OUT = 'src/data/projects.json';

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'portfolio-build',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

async function gh(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (!res.ok) throw new Error(`HTTP ${res.status}`); // deliberately no path: could contain private repo names
  return res.json();
}

const shape = (r, role) => {
  const o = (config.overrides || {})[r.name] || (config.overrides || {})[r.full_name] || {};
  const priv = !!r.private;
  return {
    name: r.name,
    fullName: r.full_name,
    description: priv ? '' : r.description || '',
    desc: o.desc || null,
    url: priv ? '' : r.html_url,
    homepage: o.homepage || (priv ? '' : r.homepage || ''),
    language: priv ? '' : r.language || '',
    topics: priv ? [] : r.topics || [],
    stars: priv ? 0 : r.stargazers_count || 0,
    pushedAt: r.pushed_at,
    role,
    private: priv,
    ...(o.embed === false ? { embed: false } : {}),
  };
};

// ---- stack detection -------------------------------------------------------
const NOISE = new Set(['HTML', 'CSS', 'SCSS', 'Less', 'Dockerfile', 'Batchfile', 'PowerShell', 'Shell', 'Makefile', 'Procfile']);
const LABELS = { TSQL: 'T-SQL', PLpgSQL: 'PostgreSQL', PLSQL: 'PL/SQL' };
const FRAMEWORKS = [
  ['next', 'Next.js'], ['react', 'React'], ['vue', 'Vue'], ['@angular/core', 'Angular'], ['svelte', 'Svelte'],
  ['tailwindcss', 'Tailwind'], ['express', 'Express'], ['@nestjs/core', 'NestJS'],
];

async function detectStack(full) {
  const out = new Set();
  try {
    const langs = await gh(`/repos/${full}/languages`);
    Object.entries(langs).sort((a, b) => b[1] - a[1]).map(([l]) => l).filter((l) => !NOISE.has(l)).slice(0, 3)
      .forEach((l) => out.add(LABELS[l] || l));
    if (out.has('C#')) out.add('.NET');
  } catch {}
  try {
    const tree = await gh(`/repos/${full}/git/trees/HEAD`); // root level only
    const names = (tree.tree || []).map((t) => t.path.toLowerCase());
    if (names.some((n) => n.endsWith('.sln') || n.endsWith('.csproj'))) out.add('.NET');
    if (names.includes('pubspec.yaml')) out.add('Flutter');
    if (names.includes('requirements.txt') || names.includes('pyproject.toml')) out.add('Python');
    if (names.includes('dockerfile') || names.includes('docker-compose.yml')) out.add('Docker');
    if (names.includes('package.json')) {
      const pj = await gh(`/repos/${full}/contents/package.json`);
      const j = JSON.parse(Buffer.from(pj.content, 'base64').toString('utf8'));
      const deps = { ...j.dependencies, ...j.devDependencies };
      for (const [k, label] of FRAMEWORKS) if (deps[k]) out.add(label);
    }
  } catch {}
  return [...out];
}

// ---- collect ---------------------------------------------------------------
let previous = [];
try { previous = JSON.parse(await readFile(OUT, 'utf8')).projects || []; } catch {}

const projects = [];
const seen = new Set();
const add = (p) => { if (!seen.has(p.fullName)) { seen.add(p.fullName); projects.push(p); } };

try {
  const owned = await gh(`/users/${user}/repos?per_page=100&sort=pushed`);
  for (const r of owned) {
    if (r.fork || r.archived || config.exclude.includes(r.name)) continue;
    if ((r.topics || []).includes(config.topic) || config.include.includes(r.name)) add(shape(r, 'owner'));
  }
} catch (e) {
  console.warn('GitHub fetch failed, keeping previous projects.json:', e.message);
  process.exit(0);
}

try {
  const prs = await gh(`/search/issues?q=${encodeURIComponent(`author:${user} is:pr is:merged -user:${user}`)}&per_page=100`);
  for (const pr of prs.items || []) {
    const full = pr.repository_url.replace('https://api.github.com/repos/', '');
    if (seen.has(full)) continue;
    try { const r = await gh(`/repos/${full}`); if (!r.private) add(shape(r, 'contributor')); } catch {}
  }
} catch (e) {
  console.warn('PR search skipped:', e.message);
}

// collaborator / organization repos (needs a user token)
const cfg = config.contributed || { groups: [], hide: [] };
const hide = new Set((cfg.hide || []).map((s) => s.toLowerCase()));
let collab = null; // null = not fetched (keep previous), [] = fetched
if (token) {
  try {
    const mine = [];
    for (let page = 1; page <= 5; page++) {
      const batch = await gh(`/user/repos?affiliation=collaborator,organization_member&per_page=100&sort=pushed&page=${page}`);
      mine.push(...batch);
      if (batch.length < 100) break;
    }
    const others = mine.filter((r) => r.owner.login.toLowerCase() !== user.toLowerCase() && !r.archived && !hide.has(r.full_name.toLowerCase()));

    if (discover) {
      console.log(`\nRepos you collaborate on (${others.length}):\n`);
      for (const r of others) console.log(`${r.full_name}${r.private ? '  (private)' : ''}  — pushed ${r.pushed_at?.slice(0, 10)}`);
      process.exit(0);
    }

    collab = [];
    const groups = new Map();
    let more = { count: 0, latest: '', stack: new Set() };
    for (const r of others) {
      if (!r.private) { collab.push({ ...shape(r, 'contributor'), src: 'collab' }); continue; }
      const lower = r.name.toLowerCase();
      const g = (cfg.groups || []).find((x) => x.match.some((m) => lower.includes(m.toLowerCase())));
      const stack = await detectStack(r.full_name);
      const bucket = g
        ? groups.get(g.id) || groups.set(g.id, { g, count: 0, latest: '', stack: new Set() }).get(g.id)
        : more;
      bucket.count++;
      if (!bucket.latest || r.pushed_at > bucket.latest) bucket.latest = r.pushed_at;
      stack.forEach((s) => bucket.stack.add(s));
    }
    for (const { g, count, latest, stack } of groups.values()) {
      collab.push({
        name: g.id, fullName: `group:${g.id}`, title: g.title, description: '', desc: g.desc || null,
        url: '', homepage: '', language: '', topics: [], stars: 0, pushedAt: latest, role: 'contributor',
        private: true, count, stack: [...stack].slice(0, 6), src: 'collab',
      });
    }
    if (cfg.showMore !== false && more.count > 0) {
      collab.push({
        name: 'more', fullName: 'group:more',
        title: { en: 'More private projects', ar: 'مشاريع خاصة أخرى' },
        description: '', desc: { en: 'Contributing to additional private repositories.', ar: 'مساهمة في مستودعات خاصة إضافية.' },
        url: '', homepage: '', language: '', topics: [], stars: 0, pushedAt: more.latest, role: 'contributor',
        private: true, count: more.count, stack: [...more.stack].slice(0, 6), src: 'collab',
      });
    }
  } catch (e) {
    console.warn('Collaborator repos skipped (token invalid / expired / lacks access):', e.message);
  }
} else if (discover) {
  console.log('Set GITHUB_TOKEN first.');
  process.exit(1);
}

if (collab) collab.forEach(add);
else previous.filter((p) => p.src === 'collab').forEach(add); // token missing/expired -> keep last known cards

projects.push(...(config.extra || []));
projects.sort((a, b) =>
  (a.fullName === 'group:more') - (b.fullName === 'group:more') || // "more private projects" always last
  new Date(b.pushedAt || 0) - new Date(a.pushedAt || 0));

await mkdir('src/data', { recursive: true });
await writeFile(OUT, JSON.stringify({ updatedAt: new Date().toISOString(), projects }, null, 2));
console.log(`projects.json: ${projects.length} projects`);
