export type KeelCategory =
  | 'Orchestration'
  | 'Ingest & Migrate'
  | 'Quality, Audit & Privacy'
  | 'ML & Local NLP';

export interface KeelTool {
  index: number;
  verb: string;
  name: string;
  category: KeelCategory;
  replaces: string;
  commands: string[];
  summary: string;
  repoUrl: string;
  isPack?: boolean;
}

export interface KeelHubCommand {
  command: string;
  summary: string;
  example: string;
}

export const keelHubCommands: KeelHubCommand[] = [
  {
    command: 'keel init [DB_URL]',
    summary: 'Initialize .keel/keel.toml, deterministic .keel/graph.json (declared + implicit normalized FKs, PII, anomalies), and .keel/mask.toml.',
    example: 'keel init sqlite:///app.db --format agent',
  },
  {
    command: 'keel graph <show|refresh|verify>',
    summary: 'Inspect, refresh, or drift-verify the live database schema and PII inventory against .keel/graph.json.',
    example: 'keel graph verify --format agent',
  },
  {
    command: 'keel inspect [TARGET]',
    summary: 'Polymorphically inspect the project graph, databases, SQL, Excel/ODS workbooks, contracts, LightGBM models, .keel.html receipts, and datasets.',
    example: 'keel inspect twin.keel.html --format agent',
  },
  {
    command: 'keel diff <A> <B>',
    summary: 'Polymorphically diff live SQL queries, DB schemas, spreadsheets, ODCS/TOML contracts, drift baselines, and datasets with auto-hydrated primary keys.',
    example: 'keel diff queries/v1.sql queries/v2.sql --format agent',
  },
  {
    command: 'keel check [PATH]',
    summary: 'Fast in-process offline gate over contracts, graph-grounded SQL + join normalization hints, feature specs, and pipeline DAGs.',
    example: 'keel check --strict --format agent',
  },
  {
    command: 'keel audit <FILE.sql|--query>',
    summary: 'Unified SQLite + PostgreSQL proof-carrying SQL auditor with automatic .keel/ DB, domain rules, and schema hydration.',
    example: 'keel audit queries/revenue.sql --format agent',
  },
  {
    command: 'keel twin [SOURCE] --out <TWIN.db>',
    summary: 'Create or verify zero-PII, edge-case-preserving production twins or surgical --around <table>.<col>=<val> N-hop bug-repro databases.',
    example: 'keel twin --around customers.id=42 --hops 2 --peers 5 --out repro.db --format agent',
  },
  {
    command: 'keel fuzz <FILE.sql|--query>',
    summary: 'Adversarially fuzz read-only SQL in an isolated sandbox for NULL collapse, 1:N join fanout, division by zero, empty tables, and case/whitespace drift.',
    example: 'keel fuzz queries/revenue.sql --receipt fuzz.keel.html --format agent',
  },
  {
    command: 'keel report --out <FILE.keel.html>',
    summary: 'Generate a self-contained offline .keel.html project dossier combining graph, checks, audits, fuzz results, and embedded JSON receipts.',
    example: 'keel report --out dossier.keel.html --audit queries/revenue.sql --format agent',
  },
  {
    command: 'keel pr-gate [--base main]',
    summary: 'Single-command CI / PR quality gate with git diff detection, --verify-graph, --audit-changed, --fuzz-changed, Markdown PR comments, and HTML receipts.',
    example: 'keel pr-gate --base main --verify-graph --fuzz-changed --github-comment pr.md --format agent',
  },
  {
    command: 'keel query [SOURCE] <SQL>',
    summary: 'Universal read-only SQL federating CSV, TSV, JSONL, Parquet, Excel/ODS (#Sheet), SQLite (#table), and PostgreSQL in one query with --out export.',
    example: 'keel query --source c=customers.csv --source o=orders.parquet "SELECT c.name, SUM(o.amount) FROM c JOIN o ON c.id=o.customer_id GROUP BY 1"',
  },
  {
    command: 'keel train <DATA> --target <COL>',
    summary: 'Pure-Rust leaf-wise GBDT trainer (binary & regression) with missing-value routing and Fisher categorical splits, exporting LightGBM v4 .txt directly scorable by keel score.',
    example: 'keel train churn.csv --target churned --drop id --out model.txt --receipt model.keel.html --format agent',
  },
  {
    command: 'keel explore [SOURCE]',
    summary: 'Interactive terminal REPL (tables, schema, head, stats, SQL) on TTY or structured per-column/sample snapshot in --format agent.',
    example: 'keel explore customers.csv --format agent',
  },
  {
    command: 'keel describe | skill | shims | completions | doctor | pack',
    summary: 'Live Clap schema discovery, compact agent router SKILL.md installer, legacy argv[0] symlink shims, shell completions, health checks, and first-party packs.',
    example: 'keel describe stat --format agent',
  },
];

const CRATE_BASE = 'https://github.com/robertguss/keel-stack/tree/main';

export const keelTools: KeelTool[] = [
  {
    index: 1,
    verb: 'run',
    name: 'runkeel',
    category: 'Orchestration',
    replaces: 'Airflow / Prefect / custom bash wrappers',
    commands: ['run', 'plan --mermaid', 'history'],
    summary: 'Zero-daemon parallel Rust DAG pipeline runner for Keel and shell/SQL workflows.',
    repoUrl: `${CRATE_BASE}/crates/runkeel`,
  },
  {
    index: 2,
    verb: 'fetch',
    name: 'fetchkeel',
    category: 'Ingest & Migrate',
    replaces: 'Python REST pagination scripts',
    commands: ['run', 'get', 'state'],
    summary: 'Declarative REST API extractor to JSONL with Link/cursor/page pagination, rate-limit backoff, and incremental watermarks.',
    repoUrl: `${CRATE_BASE}/crates/fetchkeel`,
  },
  {
    index: 3,
    verb: 'pack canvas',
    name: 'dapkeel',
    category: 'Ingest & Migrate',
    replaces: 'instructure-dap-client (Python)',
    commands: ['list', 'schema --to-contract odcs', 'initdb', 'syncdb'],
    summary: 'First-party Canvas Data 2 pack (Instructure DAP) with ODCS contract export and PostgreSQL COPY replication.',
    repoUrl: `${CRATE_BASE}/packs/keel-canvas`,
    isPack: true,
  },
  {
    index: 4,
    verb: 'data',
    name: 'datakeel',
    category: 'Quality, Audit & Privacy',
    replaces: 'datacontract-cli',
    commands: ['infer', 'check', 'diff', 'lint', 'codegen'],
    summary: 'Data contract, schema drift, quarantine, and codegen engine with native ODCS v3.2.0 support.',
    repoUrl: `${CRATE_BASE}/crates/datakeel`,
  },
  {
    index: 5,
    verb: 'load',
    name: 'loadkeel',
    category: 'Ingest & Migrate',
    replaces: 'pandas.to_sql / custom ETL loaders',
    commands: ['load', 'flatten'],
    summary: 'JSONL, CSV, and Parquet to PostgreSQL binary/CSV COPY and atomic ON CONFLICT upsert bulk loader.',
    repoUrl: `${CRATE_BASE}/crates/loadkeel`,
  },
  {
    index: 6,
    verb: 'sql',
    name: 'sqlkeel',
    category: 'Quality, Audit & Privacy',
    replaces: 'sqlfluff / manual migration reviews',
    commands: ['check', 'lineage', 'rules', 'schema'],
    summary: 'Contract- and graph-grounded SQL semantic bug analyzer, migration lock safety checker, dbt/Jinja preprocessor, and column-level lineage tool.',
    repoUrl: `${CRATE_BASE}/crates/sqlkeel`,
  },
  {
    index: 7,
    verb: 'stat',
    name: 'statkeel',
    category: 'Quality, Audit & Privacy',
    replaces: 'ydata-profiling',
    commands: ['profile', 'join', 'audit', 'compare'],
    summary: 'EDA data profiler with offline SVG HTML reports, cross-source join health checker, live read-only SQL trust auditor, and snapshot drift comparator.',
    repoUrl: `${CRATE_BASE}/crates/statkeel`,
  },
  {
    index: 8,
    verb: 'map',
    name: 'mapkeel',
    category: 'Quality, Audit & Privacy',
    replaces: 'SchemaSpy (Java + Graphviz)',
    commands: ['map', 'edges', 'diff', 'init-contracts'],
    summary: 'Zero-Java, zero-Graphviz PostgreSQL/SQLite database cataloger with inline SVG & Mermaid ER diagrams, schema anomaly checks, and implicit FK discovery.',
    repoUrl: `${CRATE_BASE}/crates/mapkeel`,
  },
  {
    index: 9,
    verb: 'pg',
    name: 'pgkeel',
    category: 'Ingest & Migrate',
    replaces: 'pgloader (Common Lisp)',
    commands: ['plan', 'migrate', 'verify'],
    summary: 'Zero-Lisp PostgreSQL migrator: move SQLite, MySQL/MariaDB, CSV, JSONL, and Parquet into Postgres with DDL translation, parallel COPY, and verification.',
    repoUrl: `${CRATE_BASE}/crates/pgkeel`,
  },
  {
    index: 10,
    verb: 'lite',
    name: 'litekeel',
    category: 'Ingest & Migrate',
    replaces: 'sqlite-utils (Python)',
    commands: ['insert', 'upsert', 'enable-fts', 'search', 'extract', 'transform'],
    summary: 'Single-binary Rust drop-in for sqlite-utils: ingest CSV/TSV/JSON/JSONL/Parquet into SQLite with --alter, --flatten, upserts, FTS5 search, extract, and analyze.',
    repoUrl: `${CRATE_BASE}/crates/litekeel`,
  },
  {
    index: 11,
    verb: 'mask',
    name: 'maskkeel',
    category: 'Quality, Audit & Privacy',
    replaces: 'Ad-hoc masking SQL/Python scripts',
    commands: ['scan', 'mask', 'verify'],
    summary: 'Deterministic, referentially-intact PII/FERPA data scrubber (keyed HMAC-SHA256) across CSV, TSV, JSONL, Parquet, SQLite, and PostgreSQL with HTML compliance receipts.',
    repoUrl: `${CRATE_BASE}/crates/maskkeel`,
  },
  {
    index: 12,
    verb: 'sheet',
    name: 'sheetkeel',
    category: 'Ingest & Migrate',
    replaces: 'openpyxl / pandas.read_excel',
    commands: ['inspect', 'export', 'pack', 'diff'],
    summary: 'Excel (.xlsx/.xls/.xlsb/.ods) engine: inspect workbooks, forward-fill merged cells (--unmerge), export to CSV/Parquet/SQLite, pack, and diff.',
    repoUrl: `${CRATE_BASE}/crates/sheetkeel`,
  },
  {
    index: 13,
    verb: 'audit',
    name: 'auditkeel',
    category: 'Quality, Audit & Privacy',
    replaces: 'Manual CTE row-count debugging',
    commands: ['run', 'check', 'diff'],
    summary: 'Proof-carrying SQL analysis auditor for SQLite and PostgreSQL: read-only CTE row waterfalls, join fan-out & coverage probes, grain spot-checks, live diffs, and HTML receipts.',
    repoUrl: `${CRATE_BASE}/crates/auditkeel`,
  },
  {
    index: 14,
    verb: 'score',
    name: 'scorekeel',
    category: 'ML & Local NLP',
    replaces: 'Python LightGBM + shap inference containers',
    commands: ['inspect', 'score', 'serve', 'bench'],
    summary: 'Zero-Python pure-Rust LightGBM scorer and exact Lundberg TreeSHAP explainer for CSV, JSONL, Parquet, and HTTP microservices.',
    repoUrl: `${CRATE_BASE}/crates/scorekeel`,
  },
  {
    index: 15,
    verb: 'drift',
    name: 'driftkeel',
    category: 'ML & Local NLP',
    replaces: 'Evidently / Python drift notebooks',
    commands: ['snapshot', 'check'],
    summary: 'Zero-Python ML feature, prediction, and concept drift monitor (PSI, KS, Jensen-Shannon, missingness spikes, calibration ECE & offline HTML drift receipts).',
    repoUrl: `${CRATE_BASE}/crates/driftkeel`,
  },
  {
    index: 16,
    verb: 'eval',
    name: 'evalkeel',
    category: 'ML & Local NLP',
    replaces: 'scikit-learn + Fairlearn eval scripts',
    commands: ['binary', 'regress'],
    summary: 'Model-agnostic ML backtest, calibration, conformal coverage, subgroup fairness parity, and tamper-evident HTML Model Card engine.',
    repoUrl: `${CRATE_BASE}/crates/evalkeel`,
  },
  {
    index: 17,
    verb: 'text',
    name: 'textkeel',
    category: 'ML & Local NLP',
    replaces: 'Cloud NLP APIs / heavy Python scikit-learn pipelines',
    commands: ['train', 'classify', 'export-browser'],
    summary: 'Zero-Python, zero-PII local Rust TF-IDF (1,2)-gram + L2 Multinomial Logistic text classifier with phrase attribution and offline HTML playground export.',
    repoUrl: `${CRATE_BASE}/crates/textkeel`,
  },
  {
    index: 18,
    verb: 'fea',
    name: 'feakeel',
    category: 'ML & Local NLP',
    replaces: 'Feast / leak-prone feature SQL scripts',
    commands: ['init', 'validate', 'compile', 'run'],
    summary: 'Leak-free point-in-time ML feature store compiler and static temporal leakage linter for PostgreSQL LATERAL queries.',
    repoUrl: `${CRATE_BASE}/crates/feakeel`,
  },
];
