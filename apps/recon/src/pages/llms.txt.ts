import { getCollection } from 'astro:content';

export async function GET() {
  const docs = (await getCollection('docs')).filter((doc) => doc.id !== 'index');
  docs.sort((a, b) => a.id.localeCompare(b.id));
  const lines = [
    '# Recon (v0.3.2)',
    '',
    '> Local-first, Git-native API engineering studio in Rust: `.http` collections, a hash-chained flight recorder, an outbound secret firewall, a PII airlock, and an MCP server for coding agents.',
    '',
    '## Documentation',
    '- [Overview](https://recon.robertguss.com/)',
    ...docs.map((doc) => `- [${doc.data.title}](https://recon.robertguss.com/${doc.id}/): ${doc.data.description}`),
    '- [Sponsor Robert Guss](https://robertguss.com/sponsors)',
  ];

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
