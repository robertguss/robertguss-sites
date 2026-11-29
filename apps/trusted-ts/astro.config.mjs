import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { getStarlightAnalyticsHead } from '@robertguss/shared/data/analytics';

export default defineConfig({
  site: 'https://trusted-ts.robertguss.com',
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
      title: 'Trusted TS',
      description: 'A TypeScript engine for running code nobody has read: preemptible Z3-verified actors paired with zero-trust Landlock/seccomp capability boxes.',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/robertguss/trusted-ts' },
        { icon: 'x.com', label: 'X', href: 'https://x.com/_robguss' },
      ],
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://trusted-ts.robertguss.com/og.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:alt',
            content: 'Trusted TS — Preemptible Z3-verified TypeScript actors with Landlock/seccomp sandboxes',
          },
        },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:site', content: '@_robguss' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://trusted-ts.robertguss.com/og.png' } },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:image:alt',
            content: 'Trusted TS — Preemptible Z3-verified TypeScript actors with Landlock/seccomp sandboxes',
          },
        },
        ...getStarlightAnalyticsHead('PUBLIC_CF_BEACON_TRUSTED_TS'),
      ],
      customCss: ['@robertguss/shared/styles/starlight-theme.css', './src/styles/accent.css'],
      components: {
        Footer: './src/components/Footer.astro',
      },
      sidebar: [
        {
          label: 'Getting Started',
          items: [
            { label: 'Quickstart', slug: 'getting-started/quickstart' },
            { label: 'Platform Support & Requirements', slug: 'getting-started/platform-support' },
          ],
        },
        {
          label: 'Architecture & Contracts',
          items: [
            { label: 'tts Engine & VM (Contract v20)', slug: 'architecture/tts-engine' },
            { label: 'tts-box Host & Sandboxes (Contract v24)', slug: 'architecture/tts-box' },
            { label: 'Formal Verification & Security Model', slug: 'architecture/formal-verification' },
          ],
        },
        {
          label: 'Evidence & Examples',
          items: [
            { label: 'Escrow CLI Walkthrough', slug: 'demos/escrow-walkthrough' },
            { label: 'Benchmarks & Scorecard', slug: 'benchmarks' },
            { label: 'Production Reference Services', slug: 'guides/reference-services' },
          ],
        },
        {
          label: 'Ecosystem & Funding',
          items: [
            { label: 'Sponsor Trusted TS', link: 'https://robertguss.com/sponsors', attrs: { target: '_blank' } },
            { label: 'robertguss.com', link: 'https://robertguss.com', attrs: { target: '_blank' } },
          ],
        },
      ],
    }),
  ],
});
