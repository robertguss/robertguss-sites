import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { getStarlightAnalyticsHead } from '@robertguss/shared/data/analytics';

export default defineConfig({
  site: 'https://dana.robertguss.com',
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
      title: 'Dana',
      description: 'An AI-first programming language for fast, private, database-native data work.',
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
            content: 'Dana — AI-first language for fast, private, database-native data engineering',
          },
        },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:site', content: '@_robguss' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://dana.robertguss.com/og.png' } },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:image:alt',
            content: 'Dana — AI-first language for fast, private, database-native data engineering',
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
            { label: 'Quickstart CLI', slug: 'getting-started/quickstart' },
          ],
        },
        {
          label: 'Core Guides',
          items: [
            { label: 'Privacy & FERPA Model', slug: 'guides/privacy-and-ferpa' },
            { label: 'Unified SQL Pushdown', slug: 'guides/sql-pushdown' },
            { label: 'Analytics, Stats & Reports', slug: 'guides/analytics-and-reports' },
          ],
        },
        {
          label: 'Benchmarks & Verification',
          items: [
            { label: 'Benchmarks vs. Python & Polars', slug: 'benchmarks' },
            { label: 'CLI Reference', slug: 'reference/cli' },
            { label: 'Architecture, Formal Proofs & Evals', slug: 'reference/architecture-and-proofs' },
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
