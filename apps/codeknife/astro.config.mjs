import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { getStarlightAnalyticsHead } from '@robertguss/shared/data/analytics';

export default defineConfig({
  site: 'https://codeknife.robertguss.com',
  integrations: [
    starlight({
      title: 'CodeKnife',
      description: 'Deterministic code-quality CLI in Rust for Rust, TypeScript, JavaScript, Python and Go: 13 analysis blades, a shrink-only ratchet baseline, an autofix engine that makes no LLM calls, and an MCP server for coding agents.',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/robertguss/codeknife' },
        { icon: 'x.com', label: 'X', href: 'https://x.com/_robguss' },
      ],
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://codeknife.robertguss.com/og.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'CodeKnife — Deterministic code-quality CLI with 13 analysis blades and an MCP server' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:site', content: '@_robguss' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://codeknife.robertguss.com/og.png' } },
        { tag: 'meta', attrs: { name: 'twitter:image:alt', content: 'CodeKnife — Deterministic code-quality CLI with 13 analysis blades and an MCP server' } },
        ...getStarlightAnalyticsHead('PUBLIC_CF_BEACON_CODEKNIFE'),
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
            { label: 'Quickstart', slug: 'getting-started/quickstart' },
            { label: 'Core Concepts', slug: 'getting-started/concepts' },
          ],
        },
        {
          label: 'Quality Gate',
          items: [
            { label: 'The Check Gate', slug: 'gate/check' },
            { label: 'Ratchet Baseline', slug: 'gate/baseline' },
            { label: 'Loosening Guard', slug: 'gate/loosening-guard' },
            { label: 'Deep Mode (Native Linters)', slug: 'gate/deep' },
            { label: 'Verify Pipeline', slug: 'gate/verify' },
            { label: 'Health Scorecard', slug: 'gate/score' },
          ],
        },
        {
          label: 'Configuration',
          items: [
            { label: 'codeknife.toml', slug: 'config/codeknife-toml' },
            { label: 'Paths, Excludes & Changed Scope', slug: 'config/scoping' },
            { label: 'Coverage Reports', slug: 'config/coverage' },
            { label: 'The .codeknife Directory', slug: 'config/cache' },
            { label: 'Findings Model', slug: 'config/findings' },
          ],
        },
        {
          label: 'Blades',
          items: [
            { label: '1. Comments', slug: 'blades/comments' },
            { label: '2. Architecture', slug: 'blades/arch' },
            { label: '3. Clones', slug: 'blades/clones' },
            { label: '4. Dead Code', slug: 'blades/dead' },
            { label: '5. Slop', slug: 'blades/slop' },
            { label: '6. Security', slug: 'blades/sec' },
            { label: '7. Tests & CRAP', slug: 'blades/tests' },
            { label: '8. Mutation Testing', slug: 'blades/mutate' },
            { label: '9. Churn', slug: 'blades/churn' },
            { label: '10. Blast Radius', slug: 'blades/blast' },
            { label: '11. Dependencies', slug: 'blades/deps' },
            { label: '12. Docs Drift', slug: 'blades/docs' },
            { label: '13. Garden Map', slug: 'blades/map' },
          ],
        },
        {
          label: 'Fixing',
          items: [
            { label: 'Autofix Engine', slug: 'fix/autofix' },
            { label: 'Smart Test Selection', slug: 'fix/smart-test' },
          ],
        },
        {
          label: 'AI Agents',
          items: [
            { label: 'Work Orders (plan)', slug: 'agents/plan' },
            { label: 'Dossier', slug: 'agents/dossier' },
            { label: 'Reuse Oracle', slug: 'agents/reuse' },
            { label: 'MCP Server', slug: 'agents/mcp-server' },
            { label: 'Anti-Tamper Hooks', slug: 'agents/hooks' },
            { label: 'Init, Skill & Usage Spec', slug: 'agents/init-and-skill' },
            { label: 'Output Formats & Exit Codes', slug: 'agents/output-formats' },
          ],
        },
        {
          label: 'Languages',
          items: [
            { label: 'Language Support', slug: 'languages/support' },
            { label: 'How Metrics Are Computed', slug: 'languages/metrics' },
            { label: 'Import Resolution', slug: 'languages/import-resolution' },
          ],
        },
        {
          label: 'Reference',
          items: [
            { label: 'CLI Reference', slug: 'reference/cli' },
            { label: 'Rule Catalogue', slug: 'reference/rules' },
            { label: 'MCP Tools', slug: 'reference/mcp-tools' },
            { label: 'Crate Architecture', slug: 'reference/architecture' },
          ],
        },
        {
          label: 'Ecosystem & Funding',
          items: [
            { label: 'Sponsor CodeKnife', link: 'https://robertguss.com/sponsors', attrs: { target: '_blank' } },
            { label: 'robertguss.com', link: 'https://robertguss.com', attrs: { target: '_blank' } },
          ],
        },
      ],
    }),
  ],
});
