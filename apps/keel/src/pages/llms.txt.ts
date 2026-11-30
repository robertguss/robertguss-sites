import { keelHubCommands, keelTools } from '@robertguss/shared/data/keel-tools';

export async function GET() {
  const lines = [
    '# Keel Data Stack',
    '',
    '> One fast Rust binary consolidating 18 data, SQL trust, privacy twin, spreadsheet, federated querying, and pure-Rust ML engines (DX + AX).',
    '',
    '## Key Links',
    '- [Home & Unified CLI](https://keel.robertguss.com/)',
    '- [GitHub Repository (Monorepo)](https://github.com/robertguss/keel-stack)',
    '- [Installation & Legacy Shims](https://keel.robertguss.com/getting-started/installation/)',
    '- [Shared DX + AX Contract](https://keel.robertguss.com/getting-started/dx-ax-contract/)',
    '- [Unified Hub Commands](https://keel.robertguss.com/tools/hub-commands/)',
    '- [Live Interactive Demos](https://keel.robertguss.com/demos/)',
    '- [AI SQL Auditing Playbook](https://keel.robertguss.com/playbooks/ai-sql-auditing/)',
    '- [PostgreSQL Data Lake Playbook](https://keel.robertguss.com/playbooks/postgres-data-lake/)',
    '- [Zero-PII Twins & Scrubbing Playbook](https://keel.robertguss.com/playbooks/pii-ferpa-scrubbing/)',
    '- [Zero-Python ML Lifecycle](https://keel.robertguss.com/playbooks/zero-python-ml/)',
    '- [Sponsor Robert Guss](https://robertguss.com/sponsors)',
    '',
    '## Unified Hub Commands',
    ...keelHubCommands.map((c) => `- **\`${c.command}\`**: ${c.summary}`),
    '',
    '## Consolidated Engines (18)',
    ...keelTools.map(
      (t) =>
        `- **\`keel ${t.verb}\`** (legacy shim \`${t.name}\`, ${t.category}, replaces ${t.replaces}): ${t.summary} — ${t.repoUrl}`
    ),
  ];

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
