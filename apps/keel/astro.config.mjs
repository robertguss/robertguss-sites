import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { getStarlightAnalyticsHead } from '@robertguss/shared/data/analytics';

export default defineConfig({
  site: 'https://keel.robertguss.com',
  markdown: {
    shikiConfig: {
      langAlias: {
        mo: 'ruby',
        dana: 'ruby',
      },
    },
  },
  integrations: [
    starlight({
      title: 'Keel Data Stack',
      description: 'One fast Rust binary for data engineering, proof-carrying SQL auditing, zero-PII production twins, federated querying, and pure-Rust ML (DX + AX).',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/robertguss/keel-stack' },
        { icon: 'x.com', label: 'X', href: 'https://x.com/_robguss' },
      ],
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://keel.robertguss.com/og.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:alt',
            content: 'Keel Data Stack — One fast Rust binary for data, SQL trust, twins & ML',
          },
        },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:site', content: '@_robguss' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://keel.robertguss.com/og.png' } },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:image:alt',
            content: 'Keel Data Stack — One fast Rust binary for data, SQL trust, twins & ML',
          },
        },
        ...getStarlightAnalyticsHead('PUBLIC_CF_BEACON_KEEL'),
      ],
      customCss: ['@robertguss/shared/styles/starlight-theme.css', './src/styles/accent.css'],
      components: {
        Footer: './src/components/Footer.astro',
      },
      sidebar: [
        {
          label: 'Getting Started',
          items: [
            { label: 'Installation & Legacy Shims', slug: 'getting-started/installation' },
            { label: 'Shared DX + AX Contract', slug: 'getting-started/dx-ax-contract' },
            { label: 'Live Interactive Demos', slug: 'demos' },
          ],
        },
        {
          label: 'Playbooks',
          items: [
            { label: 'Proof-Carrying AI SQL Auditing', slug: 'playbooks/ai-sql-auditing' },
            { label: 'Zero-Python Postgres Data Lake', slug: 'playbooks/postgres-data-lake' },
            { label: 'Zero-PII Twins & PII Scrubbing', slug: 'playbooks/pii-ferpa-scrubbing' },
            { label: 'Zero-Python ML Lifecycle', slug: 'playbooks/zero-python-ml' },
          ],
        },
        {
          label: 'CLI Reference',
          items: [
            { label: 'Unified Hub Commands', slug: 'tools/hub-commands' },
            { label: 'Ingest & Migrate', slug: 'tools/ingest-and-migrate' },
            { label: 'Quality, Audit & Privacy', slug: 'tools/quality-and-privacy' },
            { label: 'ML & Local NLP', slug: 'tools/ml-and-nlp' },
            { label: 'Orchestration', slug: 'tools/orchestration' },
          ],
        },
        {
          label: 'Ecosystem & Funding',
          items: [
            { label: 'Sponsor Keel Stack', link: 'https://robertguss.com/sponsors', attrs: { target: '_blank' } },
            { label: 'robertguss.com', link: 'https://robertguss.com', attrs: { target: '_blank' } },
          ],
        },
      ],
    }),
  ],
});
