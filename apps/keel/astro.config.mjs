import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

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
      description: '18 single-binary Rust CLIs for data engineering, proof-carrying SQL auditing, FERPA/PII scrubbing, and zero-Python ML (DX + AX).',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/robertguss/keel-stack' },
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
            { label: 'Installation', slug: 'getting-started/installation' },
            { label: 'Shared DX + AX Contract', slug: 'getting-started/dx-ax-contract' },
          ],
        },
        {
          label: 'Playbooks',
          items: [
            { label: 'Proof-Carrying AI SQL Auditing', slug: 'playbooks/ai-sql-auditing' },
            { label: 'Zero-Python Postgres Data Lake', slug: 'playbooks/postgres-data-lake' },
            { label: 'Deterministic PII / FERPA Scrubbing', slug: 'playbooks/pii-ferpa-scrubbing' },
            { label: 'Zero-Python ML Lifecycle', slug: 'playbooks/zero-python-ml' },
          ],
        },
        {
          label: 'Tool Reference (18 CLIs)',
          items: [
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
