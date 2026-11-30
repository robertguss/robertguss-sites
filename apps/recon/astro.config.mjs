import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { getStarlightAnalyticsHead } from '@robertguss/shared/data/analytics';

export default defineConfig({
  site: 'https://recon.robertguss.com',
  markdown: {
    shikiConfig: {
      langAlias: {
        rhai: 'rust',
      },
    },
  },
  integrations: [
    starlight({
      title: 'Recon',
      description: 'Local-first, Git-native API engineering studio in Rust: .http collections, a hash-chained flight recorder, an outbound secret firewall, a PII airlock, and an MCP server for coding agents.',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/robertguss/recon' },
        { icon: 'x.com', label: 'X', href: 'https://x.com/_robguss' },
      ],
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://recon.robertguss.com/og.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Recon — Local-first, Git-native API engineering studio with a PII airlock and MCP server' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:site', content: '@_robguss' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://recon.robertguss.com/og.png' } },
        { tag: 'meta', attrs: { name: 'twitter:image:alt', content: 'Recon — Local-first, Git-native API engineering studio with a PII airlock and MCP server' } },
        ...getStarlightAnalyticsHead('PUBLIC_CF_BEACON_RECON'),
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
          label: 'Workspace',
          items: [
            { label: 'Configuration (.recon.toml)', slug: 'workspace/configuration' },
            { label: '.http Request Files', slug: 'workspace/http-files' },
            { label: 'Importers', slug: 'workspace/importers' },
            { label: 'Code & Type Generation', slug: 'workspace/code-generation' },
          ],
        },
        {
          label: 'Requests',
          items: [
            { label: 'Send & Test', slug: 'requests/send-and-test' },
            { label: 'Twin-Run & Diff', slug: 'requests/twin-and-diff' },
            { label: 'Transport: TLS, Proxy & Cookies', slug: 'requests/transport' },
            { label: 'Pre/Post Scripting', slug: 'requests/scripting' },
            { label: 'Auth & Request Signing', slug: 'requests/auth-and-signing' },
            { label: 'Vault & Secret URIs', slug: 'requests/vault-and-secrets' },
          ],
        },
        {
          label: 'Safety',
          items: [
            { label: 'Outbound Secret Firewall', slug: 'safety/secret-firewall' },
            { label: 'PII Airlock & Receipts', slug: 'safety/pii-airlock' },
            { label: 'Agent Policy & Approvals', slug: 'safety/agent-policy' },
          ],
        },
        {
          label: 'Recorder & Contracts',
          items: [
            { label: 'Flight Recorder', slug: 'flight/flight-recorder' },
            { label: 'Code Scanning', slug: 'contracts/code-scanning' },
            { label: 'Drift & Branch Diff', slug: 'contracts/drift' },
            { label: 'OpenAPI & ODCS Contracts', slug: 'contracts/openapi-and-odcs' },
            { label: 'Bug Report Capsules', slug: 'contracts/capsules' },
          ],
        },
        {
          label: 'Local Lab',
          items: [
            { label: 'Mock Server', slug: 'lab/mock-server' },
            { label: 'Capture Proxy, Shadow & Watch', slug: 'lab/proxy-shadow-watch' },
            { label: 'Flows', slug: 'lab/flows' },
            { label: 'Load Testing', slug: 'lab/load-testing' },
            { label: 'Pagination', slug: 'lab/pagination' },
          ],
        },
        {
          label: 'Protocols',
          items: [
            { label: 'SSE & LLM Streams', slug: 'protocols/sse' },
            { label: 'WebSocket', slug: 'protocols/websocket' },
            { label: 'GraphQL', slug: 'protocols/graphql' },
            { label: 'gRPC', slug: 'protocols/grpc' },
          ],
        },
        {
          label: 'Studio',
          items: [
            { label: 'Web Studio', slug: 'studio/web-studio' },
            { label: 'Desktop App', slug: 'studio/desktop-app' },
            { label: 'Offline Sandboxes', slug: 'studio/sandboxes' },
          ],
        },
        {
          label: 'AI Agents',
          items: [
            { label: 'MCP Server', slug: 'agents/mcp-server' },
            { label: 'Setup, Skill & Doctor', slug: 'agents/setup' },
            { label: 'Output Formats & Exit Codes', slug: 'agents/output-formats' },
          ],
        },
        {
          label: 'CI',
          items: [
            { label: 'GitHub Action', slug: 'ci/github-action' },
          ],
        },
        {
          label: 'Reference',
          items: [
            { label: 'CLI Reference', slug: 'reference/cli' },
            { label: 'MCP Tools, Resources & Prompts', slug: 'reference/mcp-tools' },
            { label: 'HTTP API', slug: 'reference/http-api' },
            { label: 'Error Codes', slug: 'reference/error-codes' },
            { label: 'Crate Architecture', slug: 'reference/architecture' },
          ],
        },
        {
          label: 'Ecosystem & Funding',
          items: [
            { label: 'Sponsor Recon', link: 'https://robertguss.com/sponsors', attrs: { target: '_blank' } },
            { label: 'robertguss.com', link: 'https://robertguss.com', attrs: { target: '_blank' } },
          ],
        },
      ],
    }),
  ],
});
