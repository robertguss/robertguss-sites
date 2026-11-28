import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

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
            { label: 'tts Engine & VM (Contract v19)', slug: 'architecture/tts-engine' },
            { label: 'tts-box Host & Sandboxes (Contract v22)', slug: 'architecture/tts-box' },
            { label: 'Formal Verification & Security Model', slug: 'architecture/formal-verification' },
          ],
        },
        {
          label: 'Evidence & Examples',
          items: [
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
