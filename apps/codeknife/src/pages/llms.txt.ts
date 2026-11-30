import { getCollection } from 'astro:content';

export async function GET() {
  const docs = (await getCollection('docs')).filter((doc) => doc.id !== 'index');
  docs.sort((a, b) => a.id.localeCompare(b.id));
  const lines = [
    '# CodeKnife (v0.2.0)',
    '',
    '> Deterministic code-quality CLI in Rust for Rust, TypeScript, JavaScript, Python and Go: 13 analysis blades, a shrink-only ratchet baseline, an autofix engine that makes no LLM calls, and an MCP server for coding agents.',
    '',
    '## Documentation',
    '- [Overview](https://codeknife.robertguss.com/)',
    ...docs.map((doc) => `- [${doc.data.title}](https://codeknife.robertguss.com/${doc.id}/): ${doc.data.description}`),
    '- [Sponsor Robert Guss](https://robertguss.com/sponsors)',
  ];

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
