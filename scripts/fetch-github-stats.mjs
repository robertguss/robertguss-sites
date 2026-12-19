#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_PATH = resolve(__dirname, '../packages/shared/src/data/github-stats.json');

const FLAGSHIP_REPOS = [
  'rain',
  'mist',
  'drain',
  'raindb',
  'rainkv',
  'mo',
  'dana',
  'trusted-ts',
  'keel',
  'recon',
  'codeknife',
  'mirage',
  'pulse',
  'agent-skills',
  'bron',
  'reformed-bible-study',
  'thunderfall',
  'speak',
  'qgate',
  'homebrew-tap',
];

const FALLBACK_VERSIONS = {
  rain: 'v0.11.0',
  rainkv: 'v0.1.1',
  mo: 'v0.9.5',
  dana: 'v0.12.2-beta',
  'trusted-ts': 'v0.27.0',
  keel: 'v0.1.0',
  recon: 'v0.3.2',
  codeknife: 'v0.2.0',
  mirage: 'v0.2.0',
};

function loadExisting() {
  if (!existsSync(OUT_PATH)) return null;
  try {
    return JSON.parse(readFileSync(OUT_PATH, 'utf8'));
  } catch {
    return null;
  }
}

function ghJson(args) {
  const out = execFileSync('gh', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  return JSON.parse(out);
}

async function fetchPublicJson(url) {
  const headers = { 'User-Agent': 'robertguss-sites-stats-fetcher' };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

function hasGhCli() {
  try {
    execFileSync('gh', ['auth', 'status'], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const existing = loadExisting();
  const useGh = hasGhCli();

  let user;
  let publicSourceRepos = [];

  try {
    if (useGh) {
      user = ghJson(['api', 'users/robertguss']);
      publicSourceRepos = ghJson([
        'repo',
        'list',
        'robertguss',
        '--limit',
        '500',
        '--source',
        '--visibility',
        'public',
        '--json',
        'name,stargazerCount,forkCount,isArchived,pushedAt,description,homepageUrl,isPrivate',
      ]).filter((r) => !r.isArchived);
    } else {
      user = await fetchPublicJson('https://api.github.com/users/robertguss');
      let page = 1;
      while (page <= 6) {
        const batch = await fetchPublicJson(
          `https://api.github.com/users/robertguss/repos?type=owner&per_page=100&page=${page}`
        );
        if (!Array.isArray(batch) || batch.length === 0) break;
        for (const r of batch) {
          if (!r.fork && !r.archived) {
            publicSourceRepos.push({
              name: r.name,
              stargazerCount: r.stargazers_count ?? 0,
              forkCount: r.forks_count ?? 0,
              isArchived: Boolean(r.archived),
              pushedAt: r.pushed_at,
              description: r.description ?? '',
              homepageUrl: r.homepage ?? '',
              isPrivate: Boolean(r.private),
            });
          }
        }
        if (batch.length < 100) break;
        page += 1;
      }
    }
  } catch (err) {
    if (existing) {
      console.warn(`[fetch-github-stats] Using cached stats (${err.message})`);
      return;
    }
    throw err;
  }

  const byName = new Map(publicSourceRepos.map((r) => [r.name, r]));
  const totalStars = publicSourceRepos.reduce((sum, r) => sum + (r.stargazerCount || 0), 0);

  const repos = {};
  for (const name of FLAGSHIP_REPOS) {
    const prev = existing?.repos?.[name] ?? {};
    let info = byName.get(name);
    let isPrivate = false;

    if (!info && useGh) {
      try {
        const raw = ghJson(['api', `repos/robertguss/${name}`]);
        isPrivate = Boolean(raw.private);
        info = {
          name: raw.name,
          stargazerCount: raw.stargazers_count ?? 0,
          forkCount: raw.forks_count ?? 0,
          pushedAt: raw.pushed_at,
          description: raw.description ?? '',
          homepageUrl: raw.homepage ?? '',
        };
      } catch {
      }
    }

    let latestRelease = prev.latestRelease ?? FALLBACK_VERSIONS[name] ?? null;
    if (useGh) {
      try {
        const rels = ghJson([
          'release',
          'list',
          '-R',
          `robertguss/${name}`,
          '--limit',
          '1',
          '--json',
          'tagName',
        ]);
        if (Array.isArray(rels) && rels[0]?.tagName) {
          latestRelease = rels[0].tagName;
        }
      } catch {
      }
    } else if (!isPrivate) {
      try {
        const rel = await fetchPublicJson(`https://api.github.com/repos/robertguss/${name}/releases/latest`);
        if (rel?.tag_name) latestRelease = rel.tag_name;
      } catch {
      }
    }

    repos[name] = {
      name,
      stars: info?.stargazerCount ?? prev.stars ?? 0,
      forks: info?.forkCount ?? prev.forks ?? 0,
      pushedAt: info?.pushedAt ?? prev.pushedAt ?? null,
      description: info?.description || prev.description || '',
      homepageUrl: info?.homepageUrl || prev.homepageUrl || '',
      latestRelease,
      visibility: isPrivate ? 'private' : (prev.visibility ?? 'public'),
    };
  }

  const keelStars = repos.keel?.stars || 0;

  const payload = {
    generatedAt: new Date().toISOString(),
    profile: {
      login: user?.login ?? 'robertguss',
      name: user?.name ?? 'Robert Guss',
      followers: user?.followers ?? existing?.profile?.followers ?? 0,
      publicRepos: user?.public_repos ?? existing?.profile?.publicRepos ?? publicSourceRepos.length,
      publicSourceRepos: publicSourceRepos.length,
      totalStars,
      keelStars,
    },
    repos,
  };

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(
    `[fetch-github-stats] Wrote ${OUT_PATH} (${publicSourceRepos.length} source repos, ${totalStars} stars)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
