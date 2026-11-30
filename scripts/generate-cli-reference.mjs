import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { basename } from 'node:path';

const bin = process.argv[2];
if (!bin) {
  console.error('usage: node scripts/generate-cli-reference.mjs <path-to-recon-or-codeknife-binary>');
  process.exit(2);
}

const name = basename(bin);
const OUT = new URL(`../apps/${name}/src/content/docs/reference/cli.mdx`, import.meta.url);
const run = (args) => execFileSync(bin, args, { encoding: 'utf8' });
const optionStart = /^ {2,6}(?:-\w, )?--([\w-]+)/;

function parse(path) {
  const sections = { intro: [] };
  let current = 'intro';
  for (const line of run([...path, '--help']).split('\n')) {
    const head = line.match(/^(Usage|Arguments|Options|Commands):\s*(.*)$/);
    if (head) {
      current = head[1];
      sections[current] = head[2] ? [head[2]] : [];
    } else {
      sections[current].push(line);
    }
  }
  return sections;
}

function splitOptions(lines) {
  const entries = [];
  for (const line of lines) {
    const start = line.match(optionStart);
    if (start) entries.push({ name: start[1], lines: [line] });
    else if (entries.length) entries.at(-1).lines.push(line);
  }
  return entries;
}

const trim = (lines) => lines.join('\n').replace(/\s+$/, '').replace(/^\n+/, '');

const root = parse([]);
const rootOptions = splitOptions(root.Options);
const globals = new Set(rootOptions.map((o) => o.name));
const version = run(['--version']).trim().split(' ')[1];
let count = 0;

function render(path) {
  const s = parse(path);
  count += 1;
  const own = splitOptions(s.Options ?? []).filter((o) => !globals.has(o.name));
  const block = [trim(s.intro), '', `Usage: ${trim(s.Usage)}`];
  if (s.Arguments) block.push('', 'Arguments:', trim(s.Arguments));
  if (own.length) block.push('', 'Options:', trim(own.flatMap((o) => o.lines)));
  const subs = (s.Commands ?? [])
    .map((l) => l.match(/^ {2}([a-z][\w-]*)/)?.[1])
    .filter((name) => name && name !== 'help');
  const heading = `${'#'.repeat(Math.min(path.length + 1, 4))} ${name} ${path.join(' ')}`;
  return [heading, '', '```text', ...block, '```', '', ...subs.map((name) => render([...path, name]))].join('\n');
}

const commands = root.Commands.map((l) => l.match(/^ {2}([a-z][\w-]*)/)?.[1]).filter(
  (name) => name && name !== 'help',
);
const body = commands.map((name) => render([name])).join('\n');

const page = `---
title: CLI Reference
description: Every ${name} command, argument and flag, generated from the --help output of the ${name} ${version} binary.
---

This page is generated from the \`--help\` output of the \`${name} ${version}\` binary. It lists ${commands.length} top-level commands and ${count} commands in total, counting subcommands. The text in each block is the binary's own help text.

Help text describes intent. Where a command behaves differently from its help text, the feature page for that command says so. See [Output Formats & Exit Codes](/agents/output-formats/) for the exit code contract.

## Global options

Every command accepts these options. They are left out of the per-command listings below.

\`\`\`text
Usage: ${trim(root.Usage)}

${trim(rootOptions.flatMap((o) => o.lines))}
\`\`\`

${body}`;

writeFileSync(OUT, page.replace(/\n{3,}/g, '\n\n').trimEnd() + '\n');
console.log(`wrote ${commands.length} top-level commands, ${count} total`);
