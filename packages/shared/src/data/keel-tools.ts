export type KeelCategory =
  | 'Orchestration'
  | 'Ingest & Migrate'
  | 'Quality, Audit & Privacy'
  | 'ML & Local NLP';

export interface KeelTool {
  index: number;
  name: string;
  category: KeelCategory;
  replaces: string;
  commands: string[];
  summary: string;
  repoUrl: string;
}

export const keelTools: KeelTool[] = [
  {
    index: 1,
    name: 'runkeel',
    category: 'Orchestration',
    replaces: 'Airflow / Prefect / custom bash wrappers',
    commands: ['run', 'plan --mermaid', 'history'],
    summary: 'Zero-daemon parallel Rust DAG pipeline runner for the Keel Data Stack and shell/SQL workflows.',
    repoUrl: 'https://github.com/robertguss/runkeel',
  },
  {
    index: 2,
    name: 'fetchkeel',
    category: 'Ingest & Migrate',
    replaces: 'Python REST pagination scripts',
    commands: ['fetch', 'plan', 'watermark'],
    summary: 'Declarative REST API extractor to JSONL with Link/cursor/page pagination, rate-limit backoff, and incremental watermarks.',
    repoUrl: 'https://github.com/robertguss/fetchkeel',
  },
  {
    index: 3,
    name: 'dapkeel',
    category: 'Ingest & Migrate',
    replaces: 'instructure-dap-client (Python)',
    commands: ['list', 'schema --to-contract odcs', 'initdb', 'syncdb'],
    summary: 'Blazing-fast Rust CLI for Instructure Data Access Platform (Canvas Data 2) with ODCS contract export and PostgreSQL COPY replication.',
    repoUrl: 'https://github.com/robertguss/dapkeel',
  },
  {
    index: 4,
    name: 'datakeel',
    category: 'Quality, Audit & Privacy',
    replaces: 'datacontract-cli',
    commands: ['infer', 'check', 'diff', 'lint', 'codegen'],
    summary: 'Data contract, schema drift, quarantine, and codegen CLI with native ODCS v3.2.0 support.',
    repoUrl: 'https://github.com/robertguss/datakeel',
  },
  {
    index: 5,
    name: 'loadkeel',
    category: 'Ingest & Migrate',
    replaces: 'pandas.to_sql / custom ETL loaders',
    commands: ['load', 'plan', '--evolve'],
    summary: 'JSONL, CSV, and Parquet to PostgreSQL binary/CSV COPY and atomic ON CONFLICT upsert bulk loader.',
    repoUrl: 'https://github.com/robertguss/loadkeel',
  },
  {
    index: 6,
    name: 'sqlkeel',
    category: 'Quality, Audit & Privacy',
    replaces: 'sqlfluff / manual migration reviews',
    commands: ['check', 'lineage', 'schema'],
    summary: 'Contract-grounded PostgreSQL SQL semantic bug analyzer, migration lock safety checker, dbt/Jinja preprocessor, and column-level lineage tool.',
    repoUrl: 'https://github.com/robertguss/sqlkeel',
  },
  {
    index: 7,
    name: 'statkeel',
    category: 'Quality, Audit & Privacy',
    replaces: 'ydata-profiling',
    commands: ['profile', 'join', 'audit', 'compare'],
    summary: 'EDA data profiler with offline SVG HTML reports, cross-source join health checker, live read-only SQL trust auditor, and snapshot drift comparator.',
    repoUrl: 'https://github.com/robertguss/statkeel',
  },
  {
    index: 8,
    name: 'mapkeel',
    category: 'Quality, Audit & Privacy',
    replaces: 'SchemaSpy (Java + Graphviz)',
    commands: ['map', 'edges', 'diff', 'init-contracts'],
    summary: 'Zero-Java, zero-Graphviz PostgreSQL/SQLite database cataloger with inline SVG & Mermaid ER diagrams, schema anomaly checks, and implicit FK discovery.',
    repoUrl: 'https://github.com/robertguss/mapkeel',
  },
  {
    index: 9,
    name: 'pgkeel',
    category: 'Ingest & Migrate',
    replaces: 'pgloader (Common Lisp)',
    commands: ['plan', 'migrate', 'verify'],
    summary: 'Zero-Lisp PostgreSQL migrator: move SQLite, MySQL/MariaDB, CSV, JSONL, and Parquet into Postgres with DDL translation, parallel COPY, and verification.',
    repoUrl: 'https://github.com/robertguss/pgkeel',
  },
  {
    index: 10,
    name: 'litekeel',
    category: 'Ingest & Migrate',
    replaces: 'sqlite-utils (Python)',
    commands: ['insert', 'upsert', 'enable-fts', 'search', 'extract', 'transform'],
    summary: 'Single-binary Rust drop-in for sqlite-utils: ingest CSV/TSV/JSON/JSONL/Parquet into SQLite with --alter, --flatten, upserts, FTS5 search, extract, and analyze.',
    repoUrl: 'https://github.com/robertguss/litekeel',
  },
  {
    index: 11,
    name: 'maskkeel',
    category: 'Quality, Audit & Privacy',
    replaces: 'Ad-hoc masking SQL/Python scripts',
    commands: ['scan', 'mask', 'verify'],
    summary: 'Deterministic, referentially-intact PII/FERPA data scrubber (keyed HMAC-SHA256) across CSV, TSV, JSONL, Parquet, SQLite, and PostgreSQL with HTML compliance receipts.',
    repoUrl: 'https://github.com/robertguss/maskkeel',
  },
  {
    index: 12,
    name: 'sheetkeel',
    category: 'Ingest & Migrate',
    replaces: 'openpyxl / pandas.read_excel',
    commands: ['inspect', 'export', 'pack', 'diff'],
    summary: 'Single-binary Excel (.xlsx/.xls/.xlsb/.ods) Swiss-army CLI: inspect workbooks, forward-fill merged cells (--unmerge), export to CSV/Parquet/SQLite, pack, and diff.',
    repoUrl: 'https://github.com/robertguss/sheetkeel',
  },
  {
    index: 13,
    name: 'auditkeel',
    category: 'Quality, Audit & Privacy',
    replaces: 'Manual CTE row-count debugging',
    commands: ['run', 'check', 'diff', 'skill'],
    summary: 'Proof-carrying SQL Analysis Auditor for PostgreSQL: read-only CTE row waterfalls, join fan-out & coverage probes, grain spot-checks, live query diffs, and HTML receipts.',
    repoUrl: 'https://github.com/robertguss/auditkeel',
  },
  {
    index: 14,
    name: 'scorekeel',
    category: 'ML & Local NLP',
    replaces: 'Python LightGBM + shap inference containers',
    commands: ['inspect', 'score', 'serve', 'bench', 'skill'],
    summary: 'Zero-Python pure-Rust LightGBM scorer and exact Lundberg TreeSHAP explainer for CSV, JSONL, Parquet, and HTTP microservices.',
    repoUrl: 'https://github.com/robertguss/scorekeel',
  },
  {
    index: 15,
    name: 'driftkeel',
    category: 'ML & Local NLP',
    replaces: 'Evidently / Python drift notebooks',
    commands: ['snapshot', 'check', 'skill'],
    summary: 'Zero-Python ML feature, prediction, and concept drift monitor (PSI, KS, Jensen-Shannon, missingness spikes, calibration ECE & offline HTML drift receipts).',
    repoUrl: 'https://github.com/robertguss/driftkeel',
  },
  {
    index: 16,
    name: 'evalkeel',
    category: 'ML & Local NLP',
    replaces: 'scikit-learn + Fairlearn eval scripts',
    commands: ['binary', 'regress', 'skill'],
    summary: 'Model-agnostic ML backtest, calibration, conformal coverage, subgroup fairness parity, and tamper-evident HTML Model Card engine.',
    repoUrl: 'https://github.com/robertguss/evalkeel',
  },
  {
    index: 17,
    name: 'textkeel',
    category: 'ML & Local NLP',
    replaces: 'Cloud NLP APIs / heavy Python scikit-learn pipelines',
    commands: ['train', 'classify', 'export-browser', 'skill'],
    summary: 'Zero-Python, zero-PII local Rust TF-IDF (1,2)-gram + L2 Multinomial Logistic text classifier with phrase attribution and offline HTML playground export.',
    repoUrl: 'https://github.com/robertguss/textkeel',
  },
  {
    index: 18,
    name: 'feakeel',
    category: 'ML & Local NLP',
    replaces: 'Feast / leak-prone feature SQL scripts',
    commands: ['init', 'validate', 'compile', 'run', 'skill'],
    summary: 'Leak-free point-in-time ML feature store compiler and static temporal leakage linter for PostgreSQL LATERAL queries.',
    repoUrl: 'https://github.com/robertguss/feakeel',
  },
];
