export async function GET() {
  const lines = [
    '# Trusted TS (v0.27.0, Pre-1.0 — Engine Contract v25 / Box Contract v32)',
    '',
    '> Preemptible, formally verifiable TypeScript actors (`tts`, plus `@trusted-ts/vm` N-API SDK and `tts lsp`) paired with Linux Landlock/seccomp and macOS Seatbelt capability boxes, Verified Code Mode, zero-glue `bridge.json` / `tts-box cage`, Ed25519 boot attestation, and a durable HTTPS/mTLS/SSE/MCP host (`tts-box`). Release installer ships `tts`, `tts-box`, and SHA-256-verified Z3 4.16.0.',
    '',
    '## Documentation',
    '- [Overview](https://trusted-ts.robertguss.com/)',
    '- [Quickstart](https://trusted-ts.robertguss.com/getting-started/quickstart/)',
    '- [Platform Support & Requirements](https://trusted-ts.robertguss.com/getting-started/platform-support/)',
    '- [tts Engine & VM (Contract v25)](https://trusted-ts.robertguss.com/architecture/tts-engine/)',
    '- [tts-box Host & Sandboxes (Contract v32)](https://trusted-ts.robertguss.com/architecture/tts-box/)',
    '- [Formal Verification & Security Model](https://trusted-ts.robertguss.com/architecture/formal-verification/)',
    '- [Benchmarks & Verification Scorecard](https://trusted-ts.robertguss.com/benchmarks/)',
    '- [Verified Escrow CLI Walkthrough](https://trusted-ts.robertguss.com/demos/escrow-walkthrough/)',
    '- [Production Reference Services](https://trusted-ts.robertguss.com/guides/reference-services/)',
    '- [Sponsor Robert Guss](https://robertguss.com/sponsors)',
  ];

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
