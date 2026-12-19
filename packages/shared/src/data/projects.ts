export interface FlagshipProject {
  slug: 'rain' | 'mo' | 'dana' | 'trusted-ts' | 'keel' | 'recon' | 'codeknife';
  name: string;
  repo: string;
  accent: string;
  siteUrl: string;
  githubUrl: string;
  tagline: string;
  summary: string;
  installCmd: string;
  versionBadge?: string;
  earlyAccess?: boolean;
  highlights: string[];
}

export interface EcosystemItem {
  name: string;
  repo: string;
  role: string;
  url: string;
  githubUrl: string;
  description: string;
}

export interface AlsoBuiltItem {
  name: string;
  repo: string;
  url: string;
  description: string;
  category: string;
}

export const flagshipProjects: FlagshipProject[] = [
  {
    slug: 'rain',
    name: 'Rain',
    repo: 'rain',
    accent: '#06b6d4',
    siteUrl: 'https://rain.robertguss.com',
    githubUrl: 'https://github.com/robertguss/rain',
    tagline: 'A native, zero-GC C17 systems language with region safety, uncolored concurrency, and VOPR simulation.',
    summary:
      'Zero-dependency C17 compiler and runtime with Mutable Value Semantics, inferred lexical regions, deadlock-free Cown concurrency, audited C-ABI FFI, rain audit trust receipts, and built-in deterministic fault simulation.',
    installCmd: 'brew install robertguss/tap/rain',
    versionBadge: 'v0.11.0',
    highlights: [
      '38 kernel-checked Lean 4 theorems, dual TLA+ models & structured Wuffs proof goals',
      '#1 in 50k concurrent TCP echo (282 ms, 46.7 KB binary) with zero per-repo build bloat',
      'Built with Rain: Mist 3D engine, drain (Redis), raindb (Postgres wire) & rainkv (Raft)',
    ],
  },
  {
    slug: 'mo',
    name: 'Mo',
    repo: 'mo',
    accent: '#f59e0b',
    siteUrl: 'https://mo.robertguss.com',
    githubUrl: 'https://github.com/robertguss/mo',
    tagline: 'An open-source programming language and single-binary runtime for living software.',
    summary:
      '100% pure safe Rust (#![forbid(unsafe_code)]) with algebraic types, exact 128-bit Decimal, Perceus in-place reuse, zero ambient authority capabilities, isolated processes, durable actors, and typed live upgrades.',
    installCmd: 'brew install robertguss/tap/mo',
    versionBadge: 'v0.9.5',
    highlights: [
      'Calm keyword/end syntax with Bison LR(1) grammar, no null & no exceptions',
      'Confined live upgrades (mo push), offline replay/rewind & durable SQLite actors',
      'Mo Core proven type-safe in Lean 4 with TLA+ protocol models & capability fakes',
    ],
  },
  {
    slug: 'dana',
    name: 'Dana',
    repo: 'dana',
    accent: '#34d399',
    siteUrl: 'https://dana.robertguss.com',
    githubUrl: 'https://github.com/robertguss/dana',
    tagline: 'An AI-first programming language for fast, private, regulated database-native ETL.',
    summary:
      'Dana v2 separates zero-live-data AI agent authoring (dana mcp) from human-reviewed, fail-closed host execution over Core IR 2.1 in 100% pure safe Rust (#![forbid(unsafe_code)]).',
    installCmd: 'brew install robertguss/tap/dana',
    versionBadge: 'v0.12.2-beta',
    highlights: [
      '104 audited Lean 4 theorems + dana-vopr fault sim (4,000-seed live Postgres soak)',
      '0.86 s / 94 MiB on 250k regulated ETL; flat 22–23 MiB RAM up to 5M streaming rows',
      '24/24 live pass rate across Claude, Codex & Gemini over zero-live-data stdio MCP',
    ],
  },
  {
    slug: 'trusted-ts',
    name: 'Trusted TS',
    repo: 'trusted-ts',
    accent: '#a78bfa',
    siteUrl: 'https://trusted-ts.robertguss.com',
    githubUrl: 'https://github.com/robertguss/trusted-ts',
    tagline: 'A TypeScript engine for running code nobody has read.',
    summary:
      'Preemptible, formally verifiable TypeScript actors (tts) paired with zero-trust Linux Landlock/seccomp capability boxes, bundled Z3 4.16.0, a sub-5 ms native checker, and a durable host (tts-box).',
    installCmd: 'curl -fsSL https://raw.githubusercontent.com/robertguss/trusted-ts/main/scripts/install.sh | sh',
    versionBadge: 'v0.27.0',
    highlights: [
      '4.78 KiB marginal RAM per actor; Gate B 10x rigor & 2-hour c=64 soak verified',
      'Verus, Lean 4 (0 sorryAx), Kani & bundled Z3 4.16.0 proofs with SARIF 2.1.0',
      'ReDoS-proof PikeVM RegExp (>75,000x faster than V8 on evil regex) + WAL durability',
    ],
  },
  {
    slug: 'keel',
    name: 'Keel',
    repo: 'keel',
    accent: '#38bdf8',
    siteUrl: 'https://keel.robertguss.com',
    githubUrl: 'https://github.com/robertguss/keel',
    tagline: 'One fast Rust binary for data engineering, SQL trust, zero-PII twins, querying & pure-Rust ML.',
    summary:
      'Unified single-binary CLI consolidating 18 engines plus a shared .keel/ project graph, adversarial SQL fuzzing, surgical --around bug-repro twins, federated SQL querying, and pure-Rust GBDT training.',
    installCmd: 'curl -fsSL https://raw.githubusercontent.com/robertguss/keel/main/scripts/install.sh | bash',
    versionBadge: 'v0.1.0',
    highlights: [
      'One binary (`keel`) with 18 engines, unified hub verbs & legacy argv[0] shims',
      'Shared .keel/ project graph hydrating DBs, implicit FKs, rules & PII masking',
      'Zero-Python ML training & scoring (LightGBM + TreeSHAP), drift, eval & twins',
    ],
  },
  {
    slug: 'recon',
    name: 'Recon',
    repo: 'recon',
    accent: '#fb7185',
    siteUrl: 'https://recon.robertguss.com',
    githubUrl: 'https://github.com/robertguss/recon',
    tagline: 'A local-first API client that keeps secrets and personal data away from the wrong hosts and agents.',
    summary:
      'One Rust binary with Git-native .http collections, a hash-chained SQLite flight recorder, an outbound secret firewall, a deterministic PII airlock, a web studio and desktop app, and an MCP server for coding agents.',
    installCmd: 'curl -fsSL https://raw.githubusercontent.com/robertguss/recon/main/scripts/install.sh | bash',
    versionBadge: 'v0.3.2',
    highlights: [
      '33 CLI commands and a 23-tool MCP server gated by agent policy and human approval',
      'Host-scoped secrets blocked before the wire; PII masked before an agent sees a response',
      'HTTP, SSE, WebSocket, GraphQL and gRPC with OpenAPI 3.1, SARIF 2.1.0 and JUnit output',
    ],
  },
  {
    slug: 'codeknife',
    name: 'CodeKnife',
    repo: 'codeknife',
    accent: '#a3e635',
    siteUrl: 'https://codeknife.robertguss.com',
    githubUrl: 'https://github.com/robertguss/codeknife',
    tagline: 'A deterministic code-quality gate that fails only on findings that are new or worse.',
    summary:
      'One Rust binary with 13 analysis blades for Rust, TypeScript, JavaScript, Python and Go, a shrink-only ratchet baseline, a loosening guard, mutation testing, an autofix engine that makes no LLM calls, and an MCP server for coding agents.',
    installCmd: 'curl -fsSL https://raw.githubusercontent.com/robertguss/codeknife/main/scripts/install.sh | bash',
    versionBadge: 'v0.2.0',
    highlights: [
      '13 blades and 98 rule IDs covering dead code, clones, slop, security, weak tests and churn',
      'A ratchet baseline plus a guard that fails the build when thresholds are loosened',
      'Agent output, ranked work orders, a 7-tool MCP server and SARIF 2.1.0 reports',
    ],
  },
];

export const rainEcosystemItems: EcosystemItem[] = [
  {
    name: 'Mist',
    repo: 'mist',
    role: 'AI-First 3D Game Engine',
    url: 'https://rain.robertguss.com/ecosystem/built-with-rain/',
    githubUrl: 'https://github.com/robertguss/mist',
    description:
      'Deterministic 60 Hz 3D game engine in pure Rain with baked-in procedural SDF/CSG modeling, parallel Manifold Surface Nets meshing, and Figma/Vercel-style spatial Review Pins.',
  },
  {
    name: 'drain',
    repo: 'drain',
    role: 'Redis Core Server',
    url: 'https://rain.robertguss.com/ecosystem/built-with-rain/',
    githubUrl: 'https://github.com/robertguss/drain',
    description:
      'Pipelined RESP2 Redis Core server in pure Rain (716 KB binary, group-commit AOF, Pub/Sub, 200/200-seed VOPR) running 1.36M+ SET/s head-to-head with redis-server.',
  },
  {
    name: 'raindb',
    repo: 'raindb',
    role: 'PostgreSQL-Wire SQL DB',
    url: 'https://rain.robertguss.com/ecosystem/built-with-rain/',
    githubUrl: 'https://github.com/robertguss/raindb',
    description:
      'Crash-safe SQL database speaking the PostgreSQL v3 wire protocol (psql, psycopg, pgbench) in pure Rain (913 KB binary, 4 KiB B+tree + CRC-32 WAL, MVCC, 400/400-seed VOPR).',
  },
  {
    name: 'rainkv',
    repo: 'rainkv',
    role: 'Distributed Raft KV',
    url: 'https://rain.robertguss.com/ecosystem/built-with-rain/',
    githubUrl: 'https://github.com/robertguss/rainkv',
    description:
      'Distributed Raft consensus KV & coordination engine in pure Rain (739 KB binary, Pre-Vote, linearizable ReadIndex, streaming WAL, 1,000/1,000-seed VOPR).',
  },
];

export const alsoBuiltItems: AlsoBuiltItem[] = [
  {
    name: 'Mirage',
    repo: 'mirage',
    url: 'https://github.com/robertguss/mirage',
    category: 'Verified Runtime',
    description:
      'Unified Living Application Environment with Git-tracked App Memory, a browser dashboard, Copy-and-Compare, 32-tool MCP, and a Z3/Lean 4 kernel.',
  },
  {
    name: 'Pulse',
    repo: 'pulse',
    url: 'https://github.com/robertguss/pulse',
    category: 'AI Agents',
    description: 'Lean, single-owner always-on personal AI agent built in Rust.',
  },
  {
    name: 'Agent Skills',
    repo: 'agent-skills',
    url: 'https://github.com/robertguss/agent-skills',
    category: 'AI Workflows',
    description:
      'Portable skills in the open Agent Skills format that run unchanged across Claude Code, Codex, Cursor, Gemini CLI, and Antigravity.',
  },
  {
    name: 'Bron',
    repo: 'bron',
    url: 'https://github.com/robertguss/bron',
    category: 'Theology & Commons',
    description:
      'Open commons giving English readers side-by-side access to Reformed and neo-Calvinist primary sources with page-level provenance.',
  },
  {
    name: 'Reformed Bible Study',
    repo: 'reformed-bible-study',
    url: 'https://github.com/robertguss/reformed-bible-study',
    category: 'Theology & Apps',
    description: 'Free, open-source Reformed Bible study app built from openly licensed resources.',
  },
  {
    name: 'Thunderfall',
    repo: 'thunderfall',
    url: 'https://github.com/robertguss/thunderfall',
    category: 'Games',
    description: 'Third-person elemental adventure for iPad and Mac built with Godot.',
  },
  {
    name: 'Speak',
    repo: 'speak',
    url: 'https://github.com/robertguss/speak',
    category: 'Apple Apps',
    description: 'Open-source, bring-your-own-key dictation for Mac, iPhone, and iPad.',
  },
  {
    name: 'Qgate',
    repo: 'qgate',
    url: 'https://github.com/robertguss/qgate',
    category: 'Developer Tooling',
    description:
      'Local, deterministic git-hook quality gate for AI-authored code finishing mechanical checks in seconds.',
  },
];
