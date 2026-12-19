export async function GET() {
  const lines = [
    '# Mo (v0.9.5)',
    '',
    '> An open-source programming language and single-binary runtime for living software — pre-release (v0.9.5) under active Phase 5 hardening, targeting Linux and Apple Silicon macOS.',
    '',
    '## Install',
    '- `brew install robertguss/tap/mo`',
    '- From source (Rust edition 2024): `git clone https://github.com/robertguss/mo && cd mo && cargo build --release --bin mo`',
    '',
    '## Documentation',
    '- [Overview](https://mo.robertguss.com/)',
    '- [Installation](https://mo.robertguss.com/getting-started/installation/)',
    '- [Why Mo](https://mo.robertguss.com/getting-started/why-mo/)',
    '- [Quickstart](https://mo.robertguss.com/getting-started/quickstart/)',
    '- [Object-Capabilities & Safety](https://mo.robertguss.com/guides/capabilities-and-safety/)',
    '- [Executable Specs & Diffs](https://mo.robertguss.com/guides/executable-specs/)',
    '- [Services, Actors & Live Ops](https://mo.robertguss.com/guides/services-and-live-ops/)',
    '- [CLI Reference](https://mo.robertguss.com/reference/cli/)',
    '',
    '- [GitHub](https://github.com/robertguss/mo)',
    '- [Sponsor Robert Guss](https://robertguss.com/sponsors)',
  ];

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
