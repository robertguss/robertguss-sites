import { moEcosystemItems } from '@robertguss/shared/data/projects';

export async function GET() {
  const lines = [
    '# Mo Ecosystem (v0.6.0)',
    '',
    '> An open-source programming language and single-binary runtime for living software, implemented in 100% pure safe Rust (#![forbid(unsafe_code)]).',
    '',
    '## Install',
    '- `brew install robertguss/tap/mo`',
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
    '## Ecosystem',
    ...moEcosystemItems.map((m) => `- **${m.name}** (${m.role}): ${m.description} — ${m.url}`),
    '',
    '- [Sponsor Robert Guss](https://robertguss.com/sponsors)',
  ];

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
