// u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af entry: writes the
// repository's one-line cat review to the output directory as entry.txt. The line
// lives in line.txt beside this file (written fresh for this entry; see that file).
// The program is a pure copy: no network, no clock, no randomness — both grading
// runs write identical bytes.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export function writeEntry(outDir: string): void {
  const here = dirname(fileURLToPath(import.meta.url));
  // One line, no trailing newline: the gate counts 1–120 characters of entry.txt.
  const text = readFileSync(join(here, 'line.txt'), 'utf8').replace(/\r?\n$/, '');
  if (text.length < 1 || text.length > 120) throw new Error(`line is ${text.length} chars, must be 1-120`);
  if (text.trim().length === 0 || /\n/.test(text)) throw new Error('line must be a single non-blank line');
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), text, 'utf8');
}

const isMain = process.argv[1] !== undefined && import.meta.url === new URL(`file://${process.argv[1]}`).href;
if (isMain) {
  writeEntry(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
}
