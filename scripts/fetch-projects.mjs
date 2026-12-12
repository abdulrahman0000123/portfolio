// Collects portfolio projects from GitHub at build / workflow time.
//
// Sources
//  1. Own repos: topic `showcase` OR listed in config.include.
//  2. Public repos of others where the user has a merged PR (Contributor).
//  3. Repos the user collaborates on / belongs to via an org (needs a user PAT in GITHUB_TOKEN,
//     e.g. repo secret PORTFOLIO_GH_TOKEN). ONLY those listed in config.contributedInclude
//     ("owner/repo") are shown — nothing private or employer-related appears by accident.
//     Private repos are shown as a card WITHOUT a link and WITHOUT the repo's own description
//     (only the `overrides[...].desc` you wrote).
//  4. config.extra: manual entries.
//
// Discovery helper (run locally, prints to YOUR terminal only — never in CI logs):
//   $env:GITHUB_TOKEN="<read-only PAT>"; node scripts/fetch-projects.mjs --discover
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const profile = JSON.parse(await readFile('src/data/profile.json', 'utf8'));
const config = JSON.parse(await readFile('src/data/projects.config.json', 'utf8'));
const user = profile.github;
const token = process.env.GITHUB_TOKEN;
const discover = process.argv.includes('--discover');

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'portfolio-build',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

async function gh(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (!res.ok) throw new Error(`${res.status} ${path.split('?')[0]}`);
  return res.json();
}

const shape = (r, role) => {
  const key = r.full_name;
  const o = (config.overrides || {})[r.name] || (config.overrides || {})[key] || {};
  const priv = !!r.private;
  return {
    name: r.name,
    fullName: r.full_name,
    // never leak a private repo's own description / topics / link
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
  };
};

const prevFile = 'src/data/projects.json';
let projects = [];
const seen = new Set();
const add = (p) => {
  if (seen.has(p.fullName)) return;
  seen.add(p.fullName);
  projects.push(p);
};

try {
  // 1. own repos
  const owned = await gh(`/users/${user}/repos?per_page=100&sort=pushed`);
  for (const r of owned) {
    if (r.fork || r.archived || config.exclude.includes(r.name)) continue;
    const tagged = (r.topics || []).includes(config.topic);
    if (tagged || config.include.includes(r.name)) add(shape(r, 'owner'));
  }
} catch (e) {
  console.warn('GitHub fetch failed, keeping previous projects.json:', e.message);
  process.exit(0);
}

// 2. public repos with merged PRs by the user
try {
  const prs = await gh(`/search/issues?q=${encodeURIComponent(`author:${user} is:pr is:merged -user:${user}`)}&per_page=100`);
  for (const pr of prs.items || []) {
    const full = pr.repository_url.replace('https://api.github.com/repos/', '');
    if (seen.has(full) || (config.contributedExclude || []).includes(full)) continue;
    try { add(shape(await gh(`/repos/${full}`), 'contributor')); } catch {}
  }
} catch (e) {
  console.warn('PR search skipped:', e.message);
}

// 3. collaborator / organization repos (needs a user token)
const wanted = new Set(config.contributedInclude || []);
if (token) {
  try {
    const mine = [];
    for (let page = 1; page <= 5; page++) {
      const batch = await gh(`/user/repos?affiliation=collaborator,organization_member&per_page=100&sort=pushed&page=${page}`);
      mine.push(...batch);
      if (batch.length < 100) break;
    }
    const others = mine.filter((r) => r.owner.login.toLowerCase() !== user.toLowerCase());
    if (discover) {
      console.log(`\nRepos you collaborate on (${others.length}). Add the ones to show to config.contributedInclude:\n`);
      for (const r of others) console.log(`${r.full_name}${r.private ? '  (private)' : ''}  — pushed ${r.pushed_at?.slice(0, 10)}`);
      console.log('');
      process.exit(0);
    }
    for (const r of others) {
      if (wanted.has(r.full_name) && !r.archived) add(shape(r, 'contributor'));
    }
  } catch (e) {
    console.warn('Collaborator repos skipped (token is not a user token or lacks access):', e.message);
  }
} else if (discover) {
  console.log('Set GITHUB_TOKEN to a read-only personal access token first.');
  process.exit(1);
}

projects.push(...(config.extra || []));
projects.sort((a, b) => new Date(b.pushedAt || 0) - new Date(a.pushedAt || 0));

await mkdir('src/data', { recursive: true });
await writeFile(prevFile, JSON.stringify({ updatedAt: new Date().toISOString(), projects }, null, 2));
console.log(`projects.json: ${projects.length} projects`);
