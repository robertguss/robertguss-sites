export async function GET() {
  const lines = [
    '# Dana v2 (0.12.2-beta)',
    '',
    '> Agents author regulated ETL. Humans control permissions, input schemas, and release approvals. Dana treats source data as hostile and enforces confidentiality, integrity, and semantic grain on every output over one typed Core IR 2.1.',
    '',
    '## Install',
    '- `brew install robertguss/tap/dana`',
    '- `cargo install --path crates/dana-exec --locked`',
    '',
    '## Documentation',
    '- [Overview](https://dana.robertguss.com/)',
    '- [Installation](https://dana.robertguss.com/getting-started/installation/)',
    '- [Quickstart & MCP](https://dana.robertguss.com/getting-started/quickstart/)',
    '- [Privacy, Integrity & Grain](https://dana.robertguss.com/guides/privacy-and-ferpa/)',
    '- [Formats, SQLite & PostgreSQL](https://dana.robertguss.com/guides/sql-pushdown/)',
    '- [Aggregations, Windows & Sinks](https://dana.robertguss.com/guides/analytics-and-reports/)',
    '- [Benchmarks vs. DuckDB, Polars & Pandas](https://dana.robertguss.com/benchmarks/)',
    '- [CLI & MCP Reference](https://dana.robertguss.com/reference/cli/)',
    '- [Architecture, Proofs & VOPR](https://dana.robertguss.com/reference/architecture-and-proofs/)',
    '- [Sponsor Robert Guss](https://robertguss.com/sponsors)',
  ];

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
