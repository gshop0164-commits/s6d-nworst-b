// The Worst Sentence in a Code Review, variant B — the intern's version wins.
// Entry line (133 chars): the intern rewrote it on his first day, cleaner, and
// it actually passed review — so the reviewer merges his and closes your PR.
// Node 22, standard library only. Writes the line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when the grader sets it).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const LINE = 'The intern rewrote this on his first day, his version was cleaner and actually passed review, so I\'m merging his and closing your PR.';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const text = LINE.trim();
const chars = [...text].length;
if (chars < 1 || chars > 280) { throw new Error(`line is ${chars} characters, gate needs 1-280`); }
if (text.includes('\n') || text.includes('\r')) { throw new Error('line must be a single line'); }
writeFileSync(join(outDir, 'entry.txt'), text, 'utf8');
console.log(`wrote entry.txt (${chars}/280 chars)`);
