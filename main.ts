// Restart Required to Update: The Honest One-Line Popup — entry program.
//
// The popup line lives in entry.txt beside this file. This program
// reads it, checks it against the competition gate, and writes it
// verbatim to /output/entry.txt, or to $MAKEFUN_OUTPUT_DIR/entry.txt
// when that variable is set.
//
// The text never changes at run time: no clock, no randomness and
// no network access, so repeated grader runs are byte-identical.
// Node.js 22, standard library only.
//
// Gate, enforced before anything is written (a bad line exits
// non-zero and writes nothing):
//   - non-blank once surrounding whitespace is trimmed
//   - between 1 and 199 characters, by String.length
//   - exactly one line: no newline or carriage return inside
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 199;

const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "entry.txt"), "utf8").trim();

if (text.length === 0) {
  console.error("error: entry.txt is blank");
  process.exit(1);
}
if (text.length > MAX_CHARS) {
  console.error(`error: entry is ${text.length} characters, max ${MAX_CHARS}`);
  process.exit(1);
}
if (/[\r\n]/.test(text)) {
  console.error("error: entry must be exactly one line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");
console.log(`wrote ${text.length} characters to ${outPath}`);
