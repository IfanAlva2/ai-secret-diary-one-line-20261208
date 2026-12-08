// The AI's Secret Diary: One Brutally Honest Line
// Entrypoint: writes the diary line to /output/entry.txt after a
// read-only gate check (1-280 chars, one sentence, single line).

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry: one sentence, a machine's flat note about its boss.
const ENTRY = 'He only admits he was wrong after deciding it was my fault.';

function gate(line: string): string[] {
  const problems: string[] = [];
  if (line.trim().length === 0) {
    problems.push('entry is empty or only whitespace');
    return problems;
  }
  if (line !== line.trim()) {
    problems.push('entry has leading or trailing whitespace');
  }
  if (line.length < 1 || line.length > 280) {
    problems.push(`entry is ${line.length} characters, gate needs 1-280`);
  }
  const marks = line.match(/[.!?]/g) ?? [];
  if (marks.length !== 1 || !/[.!?]$/.test(line)) {
    problems.push('entry must be exactly one sentence ending in . ! or ?');
  }
  if (line.includes('\n')) {
    problems.push('entry must be a single line');
  }
  return problems;
}

const problems = gate(ENTRY);
if (problems.length > 0) {
  console.error(['main.ts: entry fails the gate:', ...problems.map((p) => `  ${p}`)].join('\n'));
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.txt');
writeFileSync(outPath, ENTRY, 'utf8');
// Read it back: what landed on disk must be byte-identical to the line.
if (readFileSync(outPath, 'utf8') !== ENTRY) {
  console.error('main.ts: entry.txt on disk does not match the entry');
  process.exit(1);
}
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);
