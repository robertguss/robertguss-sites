export async function GET() {
  const lines = [
    '# Dana (v0.7.3)',
    '',
    '> An open-source, AI-first programming language for fast, private, database-native data work.',
    '',
    '## Install',
    '- `brew install robertguss/tap/dana`',
    '',
    '## Documentation',
    '- [Overview](https://dana.robertguss.com/)',
    '- [Installation](https://dana.robertguss.com/getting-started/installation/)',
    '- [Quickstart CLI](https://dana.robertguss.com/getting-started/quickstart/)',
    '- [Privacy & FERPA Model](https://dana.robertguss.com/guides/privacy-and-ferpa/)',
    '- [SQL Pushdown (SQLite & PostgreSQL)](https://dana.robertguss.com/guides/sql-pushdown/)',
    '- [Analytics, Stats & Reports](https://dana.robertguss.com/guides/analytics-and-reports/)',
    '- [Live HTML Telemetry Report Demo](https://dana.robertguss.com/demos/telemetry-report.html)',
    '- [Benchmarks vs. Python, Pandas & Polars](https://dana.robertguss.com/benchmarks/)',
    '- [CLI Reference](https://dana.robertguss.com/reference/cli/)',
    '- [Architecture, Formal Proofs & AI Evals](https://dana.robertguss.com/reference/architecture-and-proofs/)',
    '- [Sponsor Robert Guss](https://robertguss.com/sponsors)',
  ];

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
