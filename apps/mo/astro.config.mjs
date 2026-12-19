import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { getStarlightAnalyticsHead } from '@robertguss/shared/data/analytics';

export default defineConfig({
  site: 'https://mo.robertguss.com',
  markdown: {
    shikiConfig: {
      langAlias: {
        mo: 'ruby',
      },
    },
  },
  integrations: [
    starlight({
      title: 'Mo',
      description: 'An open-source programming language and single-binary runtime (v0.9.5) for living software — explicit capabilities, Perceus reuse, isolated processes, and durable SQLite actors.',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/robertguss/mo' },
        { icon: 'x.com', label: 'X', href: 'https://x.com/_robguss' },
      ],
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://mo.robertguss.com/og.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:alt',
            content: 'Mo (v0.9.5) — An open-source programming language and single-binary runtime for living software',
          },
        },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:site', content: '@_robguss' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://mo.robertguss.com/og.png' } },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:image:alt',
            content: 'Mo (v0.9.5) — An open-source programming language and single-binary runtime for living software',
          },
        },
        ...getStarlightAnalyticsHead('PUBLIC_CF_BEACON_MO'),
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
            { label: 'Why Mo', slug: 'getting-started/why-mo' },
            { label: 'Quickstart', slug: 'getting-started/quickstart' },
          ],
        },
        {
          label: 'Language & Runtime',
          items: [
            { label: 'Object-Capabilities & Safety', slug: 'guides/capabilities-and-safety' },
            { label: 'Executable Specs & Diffs', slug: 'guides/executable-specs' },
            { label: 'Services, Actors & Live Ops', slug: 'guides/services-and-live-ops' },
            { label: 'CLI Reference', slug: 'reference/cli' },
          ],
        },
        {
          label: 'Funding',
          items: [
            { label: 'Sponsor Mo', link: 'https://robertguss.com/sponsors', attrs: { target: '_blank' } },
            { label: 'robertguss.com', link: 'https://robertguss.com', attrs: { target: '_blank' } },
          ],
        },
      ],
    }),
  ],
});
