import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

const cards = [
  {
    app: 'hub',
    domain: 'robertguss.com',
    accent: '#f59e0b',
    accentSoft: 'rgba(245, 158, 11, 0.14)',
    accentBorder: 'rgba(245, 158, 11, 0.42)',
    badge: 'OPEN SOURCE SYSTEMS',
    kicker: 'LANGUAGES · VERIFIED RUNTIMES · RUST CLIS',
    titleLines: ['Robert Guss', 'Languages, Systems & Data Tools'],
    titleSize: 52,
    subtitleLines: [
      'AI-native programming languages, formally verified runtimes, and',
      'single-binary Rust tools built with explicit contracts and proofs.',
    ],
    stats: [
      { value: 'Rain & Mist', label: 'Zero-GC C17 language & 3D engine' },
      { value: 'Mo & Dana', label: 'Living runtime & regulated ETL' },
      { value: 'Keel & Tools', label: 'Unified data CLI, Recon & CodeKnife' },
    ],
    footerLeft: 'github.com/robertguss',
    footerRight: 'Docs · Benchmarks · Sponsors',
  },
  {
    app: 'rain',
    domain: 'rain.robertguss.com',
    accent: '#06b6d4',
    accentSoft: 'rgba(6, 182, 212, 0.14)',
    accentBorder: 'rgba(6, 182, 212, 0.42)',
    badge: 'RAIN LANGUAGE',
    kicker: 'ZERO-GC C17 · REGION SAFETY · DETERMINISTIC VOPR',
    titleLines: ['Native Systems Without', 'GC or Lifetime Soup'],
    titleSize: 54,
    subtitleLines: [
      'Mutable Value Semantics, deadlock-free Cown concurrency, audited FFI,',
      '38 Lean 4 theorems, rain audit receipts & built-in fault simulation.',
    ],
    stats: [
      { value: '282 ms', label: '#1 on 50k concurrent TCP echo' },
      { value: '38 Theorems', label: 'Kernel-checked Lean 4 & TLA+' },
      { value: '0 B Bloat', label: 'Global cache; 14–54 KB binaries' },
    ],
    footerLeft: 'brew install robertguss/tap/rain',
    footerRight: 'github.com/robertguss/rain',
  },
  {
    app: 'keel',
    domain: 'keel.robertguss.com',
    accent: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.14)',
    accentBorder: 'rgba(56, 189, 248, 0.42)',
    badge: 'KEEL DATA STACK',
    kicker: 'ONE BINARY · .KEEL/ DATA GRAPH · DX + AX CONTRACT',
    titleLines: ['One Fast Rust Binary', 'for Data, Auditing & ML'],
    titleSize: 54,
    subtitleLines: [
      '18 consolidated engines plus zero-PII twins, adversarial SQL fuzzing,',
      'federated querying, pure-Rust GBDT training, and legacy shims.',
    ],
    stats: [
      { value: '1 Binary', label: '18 engines + unified hub verbs' },
      { value: 'Zero Python', label: 'Twins, fuzzing, query & GBDT' },
      { value: 'DX + AX', label: '--format agent & keel describe' },
    ],
    footerLeft: 'github.com/robertguss/keel',
    footerRight: 'MIT OR Apache-2.0',
  },
  {
    app: 'dana',
    domain: 'dana.robertguss.com',
    accent: '#34d399',
    accentSoft: 'rgba(52, 211, 153, 0.14)',
    accentBorder: 'rgba(52, 211, 153, 0.42)',
    badge: 'DANA V2 LANGUAGE',
    kicker: 'CORE IR 2.1 · ZERO-LIVE-DATA MCP · 104 LEAN 4 THEOREMS',
    titleLines: ['Fast, Private, Regulated', 'Database-Native ETL'],
    titleSize: 52,
    subtitleLines: [
      'Agents author over zero-live-data stdio MCP; humans approve plans;',
      'pure safe Rust runs fail-closed streaming ETL with VOPR verification.',
    ],
    stats: [
      { value: '0.86 s / 94 MiB', label: '#1 on 250k regulated 4-sink ETL' },
      { value: '104 Theorems', label: 'Lean 4 + 4,000-seed Postgres VOPR' },
      { value: '24 / 24 MCP', label: 'Live Claude, Codex & Gemini pass' },
    ],
    footerLeft: 'brew install robertguss/tap/dana',
    footerRight: 'github.com/robertguss/dana',
  },
  {
    app: 'mo',
    domain: 'mo.robertguss.com',
    accent: '#f59e0b',
    accentSoft: 'rgba(245, 158, 11, 0.14)',
    accentBorder: 'rgba(245, 158, 11, 0.42)',
    badge: 'MO LANGUAGE',
    kicker: '#![FORBID(UNSAFE_CODE)] · PERCEUS REUSE · LIVE UPGRADES',
    titleLines: ['A Language & Runtime for', 'Calm Living Software'],
    titleSize: 54,
    subtitleLines: [
      'Algebraic types, exact 128-bit Decimal, explicit object-capabilities,',
      'isolated processes, durable actors, and confined typed live upgrades.',
    ],
    stats: [
      { value: 'Pure Safe Rust', label: 'Zero unsafe code across runtime' },
      { value: 'mo push', label: 'Confined typed live upgrades' },
      { value: 'Lean 4 + TLA+', label: 'Verified core & Bison LR(1)' },
    ],
    footerLeft: 'brew install robertguss/tap/mo',
    footerRight: 'github.com/robertguss/mo',
  },
  {
    app: 'trusted-ts',
    domain: 'trusted-ts.robertguss.com',
    accent: '#a78bfa',
    accentSoft: 'rgba(167, 139, 250, 0.14)',
    accentBorder: 'rgba(167, 139, 250, 0.42)',
    badge: 'TRUSTED TS',
    kicker: 'PREEMPTIBLE ACTORS · BUNDLED Z3 4.16.0 · LANDLOCK V6',
    titleLines: ['A TypeScript Engine for', 'Code Nobody Has Read'],
    titleSize: 54,
    subtitleLines: [
      'Deterministic multi-tenant TypeScript actors paired with Z3 proofs,',
      'sub-5 ms native checking, PikeVM regex, and zero-trust Linux boxes.',
    ],
    stats: [
      { value: '4.78 KiB', label: 'Marginal RAM per TS actor' },
      { value: '< 5 ms', label: 'Native checker with bundled Z3' },
      { value: '2h c=64 Soak', label: 'Gate B 10x rigor + Verus/Lean' },
    ],
    footerLeft: 'tts check · sim · prove · run',
    footerRight: 'github.com/robertguss/trusted-ts',
  },
  {
    app: 'recon',
    domain: 'recon.robertguss.com',
    accent: '#fb7185',
    accentSoft: 'rgba(251, 113, 133, 0.14)',
    accentBorder: 'rgba(251, 113, 133, 0.42)',
    badge: 'RECON',
    kicker: 'SECRET FIREWALL · PII AIRLOCK · FLIGHT RECORDER',
    titleLines: ['A Local-First API Client', 'That Is Safe for Agents'],
    titleSize: 54,
    subtitleLines: [
      'Git-native .http collections, a hash-chained run ledger, and an',
      'MCP server that masks personal data before an agent sees it.',
    ],
    stats: [
      { value: '33 Commands', label: 'One Rust binary, CLI + web studio' },
      { value: '23 MCP Tools', label: 'Policy-gated, human approval' },
      { value: '5 Protocols', label: 'HTTP, SSE, WS, GraphQL, gRPC' },
    ],
    footerLeft: 'recon init --demo',
    footerRight: 'github.com/robertguss/recon',
  },
  {
    app: 'codeknife',
    domain: 'codeknife.robertguss.com',
    accent: '#a3e635',
    accentSoft: 'rgba(163, 230, 53, 0.14)',
    accentBorder: 'rgba(163, 230, 53, 0.42)',
    badge: 'CODEKNIFE',
    kicker: 'RATCHET BASELINE · LOOSENING GUARD · AUTOFIX',
    titleLines: ['Deterministic Code Quality', 'for Humans and Agents'],
    titleSize: 54,
    subtitleLines: [
      'Dead code, clones, weak tests and security footguns in one Rust',
      'binary, with a gate that fails only on what is new or worse.',
    ],
    stats: [
      { value: '13 Blades', label: 'One Rust binary, no LLM calls' },
      { value: '98 Rules', label: 'Human, Agent, JSON, SARIF output' },
      { value: '5 Languages', label: 'Rust, TS, JS, Python, Go' },
    ],
    footerLeft: 'codeknife check',
    footerRight: 'github.com/robertguss/codeknife',
  },
];

function renderCardSvg(card) {
  const pillWidth = Math.max(196, Math.round(card.badge.length * 10.2 + 54));
  const titleLineHeight = Math.round(card.titleSize * 1.18);
  const titleY1 = 198;
  const titleY2 = titleY1 + titleLineHeight;
  const subtitleY1 = card.titleLines.length > 1 ? titleY2 + 48 : titleY1 + 54;
  const subtitleY2 = subtitleY1 + 34;

  const boxWidth = 342;
  const boxGap = 23;
  const boxY = 408;

  const statsSvg = card.stats
    .map((stat, index) => {
      const x = 64 + index * (boxWidth + boxGap);
      return `
        <g>
          <rect x="${x}" y="${boxY}" width="${boxWidth}" height="114" rx="12" fill="#141412" stroke="#282824" stroke-width="1.5" />
          <rect x="${x}" y="${boxY + 18}" width="4" height="78" rx="2" fill="${card.accent}" />
          <text x="${x + 24}" y="${boxY + 52}" fill="#fafaf8" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="30" font-weight="700">${escapeXml(stat.value)}</text>
          <text x="${x + 24}" y="${boxY + 86}" fill="#a19e96" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="16.5" font-weight="400">${escapeXml(stat.label)}</text>
        </g>
      `;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#1b1b18" stroke-width="1" />
    </pattern>
    <radialGradient id="glow" cx="84%" cy="14%" r="58%">
      <stop offset="0%" stop-color="${card.accent}" stop-opacity="0.22" />
      <stop offset="100%" stop-color="#0c0c0b" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="topStripe" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${card.accent}" />
      <stop offset="100%" stop-color="${card.accent}" stop-opacity="0.2" />
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="#0c0c0b" />
  <rect width="1200" height="630" fill="url(#grid)" />
  <rect width="1200" height="630" fill="url(#glow)" />
  <rect x="0" y="0" width="1200" height="6" fill="url(#topStripe)" />

  <rect x="64" y="44" width="${pillWidth}" height="34" rx="17" fill="${card.accentSoft}" stroke="${card.accentBorder}" stroke-width="1.25" />
  <circle cx="84" cy="61" r="5" fill="${card.accent}" />
  <text x="100" y="66" fill="${card.accent}" font-family="Liberation Mono, DejaVu Sans Mono, monospace" font-size="14" font-weight="700" letter-spacing="1.2">${escapeXml(card.badge)}</text>

  <text x="1136" y="67" text-anchor="end" fill="#d4d2cb" font-family="Liberation Mono, DejaVu Sans Mono, monospace" font-size="18" font-weight="700">${escapeXml(card.domain)}</text>

  <text x="64" y="130" fill="#8f8c84" font-family="Liberation Mono, DejaVu Sans Mono, monospace" font-size="14" font-weight="700" letter-spacing="1.5">${escapeXml(card.kicker)}</text>

  <text x="64" y="${titleY1}" fill="#fafaf8" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="${card.titleSize}" font-weight="700" letter-spacing="-0.8">${escapeXml(card.titleLines[0])}</text>
  ${
    card.titleLines[1]
      ? `<text x="64" y="${titleY2}" fill="#fafaf8" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="${card.titleSize}" font-weight="700" letter-spacing="-0.8">${escapeXml(card.titleLines[1])}</text>`
      : ''
  }

  <text x="64" y="${subtitleY1}" fill="#b7b4ac" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="23" font-weight="400">${escapeXml(card.subtitleLines[0])}</text>
  <text x="64" y="${subtitleY2}" fill="#b7b4ac" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="23" font-weight="400">${escapeXml(card.subtitleLines[1])}</text>

  ${statsSvg}

  <line x1="64" y1="556" x2="1136" y2="556" stroke="#242420" stroke-width="1.25" />
  <text x="64" y="592" fill="#8f8c84" font-family="Liberation Mono, DejaVu Sans Mono, monospace" font-size="16">${escapeXml(card.footerLeft)}</text>
  <text x="1136" y="592" text-anchor="end" fill="${card.accent}" font-family="Liberation Mono, DejaVu Sans Mono, monospace" font-size="16" font-weight="700">${escapeXml(card.footerRight)}</text>
</svg>`;
}

async function main() {
  for (const card of cards) {
    const outDir = path.join(ROOT, 'apps', card.app, 'public');
    await fs.mkdir(outDir, { recursive: true });
    const outPath = path.join(outDir, 'og.png');
    const svg = renderCardSvg(card);
    await sharp(Buffer.from(svg), { density: 72 })
      .png({ compressionLevel: 9 })
      .toFile(outPath);
    const stat = await fs.stat(outPath);
    console.log(`Generated ${path.relative(ROOT, outPath)} (${stat.size} bytes)`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
