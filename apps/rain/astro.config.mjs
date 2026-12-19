import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { getStarlightAnalyticsHead } from '@robertguss/shared/data/analytics';

export default defineConfig({
  site: 'https://rain.robertguss.com',
  markdown: {
    shikiConfig: {
      langAlias: {
        rain: 'rust',
      },
    },
  },
  integrations: [
    starlight({
      title: 'Rain',
      description: 'An experimental, pre-1.0 native systems programming language focused on compile-time memory safety, uncolored concurrency, explicit capabilities, and deterministic fault simulation.',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/robertguss/rain' },
        { icon: 'x.com', label: 'X', href: 'https://x.com/_robguss' },
      ],
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://rain.robertguss.com/og.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:alt',
            content: 'Rain — Native systems programming language with compile-time safety, uncolored concurrency, and deterministic VOPR simulation',
          },
        },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:site', content: '@_robguss' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://rain.robertguss.com/og.png' } },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:image:alt',
            content: 'Rain — Native systems programming language with compile-time safety, uncolored concurrency, and deterministic VOPR simulation',
          },
        },
        ...getStarlightAnalyticsHead('PUBLIC_CF_BEACON_RAIN'),
      ],
      customCss: ['@robertguss/shared/styles/starlight-theme.css', './src/styles/accent.css'],
      components: {
        Footer: './src/components/Footer.astro',
      },
      sidebar: [
        {
          label: 'Getting Started',
          items: [
            { label: 'Quickstart & Known Limits', slug: 'getting-started/quickstart' },
          ],
        },
        {
          label: 'Language & Runtime',
          items: [
            { label: 'Language Reference', slug: 'reference/language' },
            { label: 'Concurrency, Effects & VOPR', slug: 'guides/concurrency-and-vopr' },
            { label: 'Verification, Proofs & Audit', slug: 'guides/verification-and-audit' },
          ],
        },
        {
          label: 'Performance & Ecosystem',
          items: [
            { label: '6-Language Benchmarks', slug: 'benchmarks' },
            { label: 'Built with Rain', slug: 'ecosystem/built-with-rain' },
          ],
        },
        {
          label: 'Ecosystem & Funding',
          items: [
            { label: 'Sponsor Rain', link: 'https://robertguss.com/sponsors', attrs: { target: '_blank' } },
            { label: 'robertguss.com', link: 'https://robertguss.com', attrs: { target: '_blank' } },
          ],
        },
      ],
    }),
  ],
});
