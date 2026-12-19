import { getCollection } from 'astro:content';
import { flagshipProjects, rainEcosystemItems } from '@robertguss/shared/data/projects';

export async function GET() {
  const posts = (await getCollection('blog')).sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime()
  );

  const lines = [
    '# Robert Guss',
    '',
    '> Systems & data engineer building AI-native programming languages, verified runtimes, and single-binary Rust tools.',
    '',
    '## Flagship Sites',
    ...flagshipProjects.map(
      (p) => `- [${p.name}](${p.siteUrl}): ${p.tagline} (${p.githubUrl}) — Install: \`${p.installCmd}\``
    ),
    '',
    '## Built with Rain',
    ...rainEcosystemItems.map((m) => `- [${m.name}](${m.url}) (${m.role}): ${m.description} (${m.githubUrl})`),
    '',
    '## Sponsorships',
    '- [Sponsor Robert Guss](https://robertguss.com/sponsors) — Corporate tiers (Premier, Partner, Backer) and Individual GitHub Sponsors (https://github.com/sponsors/robertguss)',
    '',
    '## Writing',
    ...posts.map((p) => `- [${p.data.title}](https://robertguss.com/blog/${p.id}/): ${p.data.description}`),
    '',
    '## Machine-Readable Endpoints',
    '- [RSS Feed](https://robertguss.com/rss.xml)',
    '- [Rain Docs llms.txt](https://rain.robertguss.com/llms.txt)',
    '- [Mo Docs llms.txt](https://mo.robertguss.com/llms.txt)',
    '- [Dana Docs llms.txt](https://dana.robertguss.com/llms.txt)',
    '- [Trusted TS Docs llms.txt](https://trusted-ts.robertguss.com/llms.txt)',
    '- [Keel Docs llms.txt](https://keel.robertguss.com/llms.txt)',
    '- [Recon Docs llms.txt](https://recon.robertguss.com/llms.txt)',
    '- [CodeKnife Docs llms.txt](https://codeknife.robertguss.com/llms.txt)',
  ];

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
