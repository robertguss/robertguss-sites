export interface FlagshipProject {
  slug: 'keel' | 'dana' | 'mo' | 'trusted-ts' | 'recon' | 'codeknife';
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
    slug: 'keel',
    name: 'Keel Data Stack',
    repo: 'keel-stack',
    accent: '#38bdf8',
    siteUrl: 'https://keel.robertguss.com',
    githubUrl: 'https://github.com/robertguss/keel-stack',
    tagline: 'One fast Rust binary for data engineering, SQL trust, zero-PII twins, querying & pure-Rust ML.',
    summary:
      'Unified single-binary CLI consolidating 18 engines plus a shared .keel/ project graph, adversarial SQL fuzzing, surgical --around bug-repro twins, federated SQL querying, and pure-Rust GBDT training.',
    installCmd: 'curl -fsSL https://raw.githubusercontent.com/robertguss/keel-stack/main/scripts/install.sh | bash',
    highlights: [
      'One binary (`keel`) with 18 engines, unified hub verbs & legacy argv[0] shims',
      'Shared .keel/ project graph hydrating DBs, implicit FKs, rules & PII masking',
      'Zero-Python ML training & scoring (LightGBM + TreeSHAP), drift, eval & twins',
    ],
  },
  {
    slug: 'dana',
    name: 'Dana',
    repo: 'dana',
    accent: '#34d399',
    siteUrl: 'https://dana.robertguss.com',
    githubUrl: 'https://github.com/robertguss/dana',
    tagline: 'An AI-first programming language for fast, private, database-native data work.',
    summary:
      'Zero-crate Rust compiler with a 2,048-row vectorized columnar VM, SQLite/PostgreSQL pushdown, compile-time [pii]/[ferpa] taint tracking, and Lean 4 soundness proofs.',
    installCmd: 'brew install robertguss/tap/dana',
    highlights: [
      'Up to 5.52x faster than Pandas and 3.35x faster than Polars on SQLite pushdown',
      'Compile-time PII/FERPA tracking with audited suppress_small_groups declassification',
      '16/16 strict pass in blind 4-model AI learnability evals with 0 privacy leaks',
    ],
  },
  {
    slug: 'mo',
    name: 'Mo Ecosystem',
    repo: 'mo',
    accent: '#f59e0b',
    siteUrl: 'https://mo.robertguss.com',
    githubUrl: 'https://github.com/robertguss/mo',
    tagline: 'A programming language and single-binary runtime for living software.',
    summary:
      '100% pure safe Rust (#![forbid(unsafe_code)]) with algebraic types, Perceus in-place reuse, zero-ambient-authority capabilities, BEAM-style actors, MCP services, and typed live upgrades.',
    installCmd: 'brew install robertguss/tap/mo',
    highlights: [
      'Executable examples and non-vacuous promise blocks checked by mo test',
      'Pure-Mo ecosystem: Arvo web framework, MoDB CoW B+Tree DB, Motet & Mosh',
      'Mo Core proven type-safe in Lean 4 with TLA+ protocol models & Bison LR(1)',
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
      'Preemptible, Z3-verified TypeScript actors (tts) on 4.78 KiB marginal RAM per actor, paired with Linux Landlock v6 / seccomp-BPF / cgroup v2 npm boxes and a durable HTTPS/mTLS/MCP host (tts-box).',
    installCmd: 'cargo build --release --locked && target/release/tts-box init /tmp/my-service --template=webhook',
    highlights: [
      '8.44 KiB/actor VmRSS at 1,000 actors; 0.049 ms p50 latency beside hostile spin/churn loops',
      'Verus 143 verified, Lean 4 (0 sorryAx), Kani 18/18, and Z3 proofs with SARIF 2.1.0',
      'ReDoS-proof PikeVM RegExp (>75,000x faster than V8 on evil regex) + WAL durability',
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
    highlights: [
      '13 blades and 98 rule IDs covering dead code, clones, slop, security, weak tests and churn',
      'A ratchet baseline plus a guard that fails the build when thresholds are loosened',
      'Agent output, ranked work orders, a 7-tool MCP server and SARIF 2.1.0 reports',
    ],
  },
];

export const moEcosystemItems: EcosystemItem[] = [
  {
    name: 'Arvo',
    repo: 'arvo',
    role: 'Web Framework',
    url: 'https://mo.robertguss.com/ecosystem/arvo/',
    githubUrl: 'https://github.com/robertguss/arvo',
    description:
      'Calm, batteries-included full-stack framework for Mo: SQLite WAL, Inertia v2 (React 19 + TypeScript + Tailwind v4), AES-256-GCM sessions, CSRF, migrations, and durable jobs in one binary.',
  },
  {
    name: 'MoDB',
    repo: 'modb',
    role: 'Embedded CoW Database',
    url: 'https://mo.robertguss.com/ecosystem/modb/',
    githubUrl: 'https://github.com/robertguss/modb',
    description:
      'Single-file, crash-safe Copy-on-Write B+Tree database built in pure Mo with per-page SHA-256 checksums, hash-chained audit ledgers, attenuated grants, and time-travel replay.',
  },
  {
    name: 'Motet',
    repo: 'motet',
    role: 'AI Agent Roster',
    url: 'https://mo.robertguss.com/ecosystem/apps-and-agents/',
    githubUrl: 'https://github.com/robertguss/motet',
    description:
      'Personal & executive AI agent roster written in Mo and backed by physically isolated MoDB vaults, walled specialist bots, attenuated delegation, and Streamable HTTP MCP.',
  },
  {
    name: 'Mosh',
    repo: 'mosh',
    role: 'Coding Agent Harness',
    url: 'https://mo.robertguss.com/ecosystem/apps-and-agents/',
    githubUrl: 'https://github.com/robertguss/mosh',
    description:
      'Deterministic-first AI coding agent harness built natively in Mo, MoDB, Arvo, and pure safe Rust with single-file ACID state and speculative CoW worlds.',
  },
  {
    name: 'Vellum',
    repo: 'vellum',
    role: 'Collaborative Workspace',
    url: 'https://mo.robertguss.com/ecosystem/apps-and-agents/',
    githubUrl: 'https://github.com/robertguss/vellum',
    description:
      'Open-source AI-native collaborative workspace built in Mo, MoDB, and Arvo with block trees, multi-view databases, advisory leases, change proposals, and 17 MCP tools.',
  },
  {
    name: 'Mobrowse',
    repo: 'mobrowse',
    role: 'Browser Engine',
    url: 'https://mo.robertguss.com/ecosystem/apps-and-agents/',
    githubUrl: 'https://github.com/robertguss/mobrowse',
    description:
      'Zero-Chromium web browser engine built from scratch in Mo — headless agent browser, live canvas viewer, and zero-socket Arvo E2E test driver.',
  },
];

export const alsoBuiltItems: AlsoBuiltItem[] = [
  {
    name: 'Astro-Theme-Creek',
    repo: 'Astro-Theme-Creek',
    url: 'https://github.com/robertguss/Astro-Theme-Creek',
    category: 'Web / Astro',
    description: 'Minimalist, fast open-source theme for Astro.',
  },
  {
    name: 'claude-code-toolkit',
    repo: 'claude-code-toolkit',
    url: 'https://github.com/robertguss/claude-code-toolkit',
    category: 'AI Workflows',
    description: 'Custom skills extending Claude Code with specialized development workflows and domain knowledge.',
  },
  {
    name: 'bmad_automated',
    repo: 'bmad_automated',
    url: 'https://github.com/robertguss/bmad_automated',
    category: 'AI Workflows',
    description: 'CLI tool for automating BMAD-METHOD development workflows with Claude Code.',
  },
  {
    name: 'agent-skills',
    repo: 'agent-skills',
    url: 'https://github.com/robertguss/agent-skills',
    category: 'AI Workflows',
    description: 'Portable skills in the open Agent Skills format for Claude Code, Codex, Cursor, and Gemini CLI.',
  },
  {
    name: 'Bron',
    repo: 'bron',
    url: 'https://github.com/robertguss/bron',
    category: 'Digital Humanities',
    description: 'Open commons giving English readers verifiable side-by-side access to Reformed & neo-Calvinist primary sources.',
  },
  {
    name: 'Qgate',
    repo: 'qgate',
    url: 'https://github.com/robertguss/qgate',
    category: 'Developer Tooling',
    description: 'Local, deterministic git-hook quality gate for AI-authored code finishing mechanical checks in seconds.',
  },
];
