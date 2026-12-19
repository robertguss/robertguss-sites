import { getCollection } from 'astro:content';

export async function GET() {
  const docs = (await getCollection('docs')).filter((doc) => doc.id !== 'index');
  docs.sort((a, b) => a.id.localeCompare(b.id));
  const lines = [
    '# Rain (v0.11.0)',
    '',
    '> An experimental, pre-1.0 native systems programming language focused on compile-time memory safety, uncolored concurrency, explicit capabilities, and deterministic fault simulation.',
    '',
    '## Documentation',
    '- [Overview](https://rain.robertguss.com/)',
    ...docs.map((doc) => `- [${doc.data.title}](https://rain.robertguss.com/${doc.id}/): ${doc.data.description}`),
    '- [Sponsor Robert Guss](https://robertguss.com/sponsors)',
  ];

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
