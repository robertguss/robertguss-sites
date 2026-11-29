import { keelTools } from '@robertguss/shared/data/keel-tools';

export async function GET() {
  const lines = [
    '# Keel Data Stack',
    '',
    '> 18 single-binary Rust CLIs for modern data engineering, proof-carrying SQL auditing, PII/FERPA scrubbing, and zero-Python ML (DX + AX).',
    '',
    '## Key Links',
    '- [Home & 18-Tool Catalog](https://keel.robertguss.com/)',
    '- [Live Interactive Demos](https://keel.robertguss.com/demos/)',
    '- [mapkeel Live ERD HTML Demo](https://keel.robertguss.com/demos/mapkeel-erd.html)',
    '- [statkeel Profile HTML Demo](https://keel.robertguss.com/demos/statkeel-profile.html)',
    '- [evalkeel Model Card HTML Demo](https://keel.robertguss.com/demos/evalkeel-model-card.html)',
    '- [textkeel Browser Playground HTML Demo](https://keel.robertguss.com/demos/textkeel-playground.html)',
    '- [Installation](https://keel.robertguss.com/getting-started/installation/)',
    '- [Shared DX + AX Contract](https://keel.robertguss.com/getting-started/dx-ax-contract/)',
    '- [AI SQL Auditing Playbook](https://keel.robertguss.com/playbooks/ai-sql-auditing/)',
    '- [PostgreSQL Data Lake Playbook](https://keel.robertguss.com/playbooks/postgres-data-lake/)',
    '- [FERPA / PII Scrubbing Playbook](https://keel.robertguss.com/playbooks/pii-ferpa-scrubbing/)',
    '- [Zero-Python ML Lifecycle](https://keel.robertguss.com/playbooks/zero-python-ml/)',
    '- [Sponsor Robert Guss](https://robertguss.com/sponsors)',
    '',
    '## All 18 Tools',
    ...keelTools.map(
      (t) => `- **${t.name}** (${t.category}, replaces ${t.replaces}): ${t.summary} — ${t.repoUrl}`
    ),
  ];

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
