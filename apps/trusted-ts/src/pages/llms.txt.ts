export async function GET() {
  const lines = [
    '# Trusted TS (v0.23.0 — Engine Contract v19 / Box Contract v22)',
    '',
    '> A TypeScript engine for running code nobody has read: preemptible Z3-verified actors (`tts`) paired with Linux Landlock/seccomp/cgroup v2 capability boxes and a durable HTTPS/mTLS/MCP host (`tts-box`).',
    '',
    '## Documentation',
    '- [Overview](https://trusted-ts.robertguss.com/)',
    '- [Quickstart](https://trusted-ts.robertguss.com/getting-started/quickstart/)',
    '- [Platform Support](https://trusted-ts.robertguss.com/getting-started/platform-support/)',
    '- [tts Engine Architecture](https://trusted-ts.robertguss.com/architecture/tts-engine/)',
    '- [tts-box Durable Host & Sandboxes](https://trusted-ts.robertguss.com/architecture/tts-box/)',
    '- [Formal Verification (Verus, Lean 4, Kani, Z3)](https://trusted-ts.robertguss.com/architecture/formal-verification/)',
    '- [Benchmarks & Verification Scorecard](https://trusted-ts.robertguss.com/benchmarks/)',
    '- [Verified Escrow CLI Walkthrough](https://trusted-ts.robertguss.com/demos/escrow-walkthrough/)',
    '- [Reference Services](https://trusted-ts.robertguss.com/guides/reference-services/)',
    '- [Sponsor Robert Guss](https://robertguss.com/sponsors)',
  ];

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
