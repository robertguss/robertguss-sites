import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { getStarlightAnalyticsHead } from '@robertguss/shared/data/analytics';

export default defineConfig({
  site: 'https://dana.robertguss.com',
  markdown: {
    shikiConfig: {
      langAlias: {
        dana: 'rust',
      },
    },
  },
  integrations: [
    starlight({
      title: 'Dana',
      description: 'Regulated ETL authoring for AI agents and human operators over Core IR 2.1, zero-live-data MCP, and 104 Lean 4 proofs.',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/robertguss/dana' },
        { icon: 'x.com', label: 'X', href: 'https://x.com/_robguss' },
      ],
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://dana.robertguss.com/og.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:alt',
            content: 'Dana v2 — Regulated ETL language with zero-live-data MCP, Core IR 2.1, and 104 Lean 4 proofs',
          },
        },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:site', content: '@_robguss' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://dana.robertguss.com/og.png' } },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:image:alt',
            content: 'Dana v2 — Regulated ETL language with zero-live-data MCP, Core IR 2.1, and 104 Lean 4 proofs',
          },
        },
        ...getStarlightAnalyticsHead('PUBLIC_CF_BEACON_DANA'),
      ],
      customCss: ['@robertguss/shared/styles/starlight-theme.css', './src/styles/accent.css'],
      components: {
        Footer: './src/components/Footer.astro',
      },
      sidebar: [
        {
          label: 'Getting Started',
          items: [
            { label: 'Installation', slug: 'getting-started/installation' },
            { label: 'Quickstart & MCP', slug: 'getting-started/quickstart' },
          ],
        },
        {
          label: 'Core Guides',
          items: [
            { label: 'Privacy, Integrity & Grain', slug: 'guides/privacy-and-ferpa' },
            { label: 'Formats, SQLite & PostgreSQL', slug: 'guides/sql-pushdown' },
            { label: 'Aggregations, Windows & Sinks', slug: 'guides/analytics-and-reports' },
          ],
        },
        {
          label: 'Benchmarks & Verification',
          items: [
            { label: 'Benchmarks vs. DuckDB, Polars & Pandas', slug: 'benchmarks' },
            { label: 'CLI & MCP Reference', slug: 'reference/cli' },
            { label: 'Architecture, Proofs & VOPR', slug: 'reference/architecture-and-proofs' },
          ],
        },
        {
          label: 'Ecosystem & Funding',
          items: [
            { label: 'Sponsor Dana', link: 'https://robertguss.com/sponsors', attrs: { target: '_blank' } },
            { label: 'robertguss.com', link: 'https://robertguss.com', attrs: { target: '_blank' } },
          ],
        },
      ],
    }),
  ],
});
