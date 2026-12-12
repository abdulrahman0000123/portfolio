// Collects portfolio projects from GitHub at build time.
// Sources: (1) own public repos with topic `showcase` or listed in `include`,
//          (2) repos owned by others where the user has a merged PR (Contributor),
//          (3) manual entries in projects.config.json -> extra.
// Private repos never appear unless GITHUB_TOKEN is set AND they carry the topic / are in `include`.
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const profile = JSON.parse(await readFile('src/data/profile.json', 'utf8'));
const config = JSON.parse(await readFile('src/data/projects.config.json', 'utf8'));
const user = profile.github;
const token = process.env.GITHUB_TOKEN;

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'portfolio-build',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

async function gh(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (!res.ok) throw new Error(`${res.status} ${path}`);
  return res.json();
}

const shape = (r, role) => {
  const o = (config.overrides || {})[r.name] || {};
  return {
    name: r.name,
    fullName: r.full_name,
    description: r.description || '',
    desc: o.desc || null, // optional bilingual {en, ar} from projects.config.json
    url: r.html_url,
    homepage: o.homepage || r.homepage || '',
    language: r.language || '',
    topics: r.topics || [],
    stars: r.stargazers_count || 0,
    pushedAt: r.pushed_at,
    role,
  };
};

let projects = [];
try {
  const owned = await gh(`/users/${user}/repos?per_page=100&sort=pushed`);
  for (const r of owned) {
    if (r.fork || r.archived || config.exclude.includes(r.name)) continue;
    const tagged = (r.topics || []).includes(config.topic);
    if (tagged || config.include.includes(r.name)) projects.push(shape(r, 'owner'));
  }

  const prs = await gh(`/search/issues?q=${encodeURIComponent(`author:${user} is:pr is:merged -user:${user}`)}&per_page=100`);
  const seen = new Set();
  for (const pr of prs.items || []) {
    const full = pr.repository_url.replace('https://api.github.com/repos/', '');
    if (seen.has(full)) continue;
    seen.add(full);
    try {
      projects.push(shape(await gh(`/repos/${full}`), 'contributor'));
    } catch {}
  }
} catch (e) {
  console.warn('GitHub fetch failed, keeping previous projects.json:', e.message);
  process.exit(0);
}

projects.push(...config.extra);
projects.sort((a, b) => new Date(b.pushedAt || 0) - new Date(a.pushedAt || 0));

await mkdir('src/data', { recursive: true });
await writeFile('src/data/projects.json', JSON.stringify({ updatedAt: new Date().toISOString(), projects }, null, 2));
console.log(`projects.json: ${projects.length} projects`);
