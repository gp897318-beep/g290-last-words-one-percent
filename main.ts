// g290-last-words-1pct — Last Words at One Percent (make.fun)
// Writes the last words of a phone battery at 1% to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Chosen from 10 candidates following the proven short-text patterns:
// Pola 86 (famous-last-words): confession/betrayal at the moment of death +
// a small digital thing stolen/leaked + ONE exact number + a mundane
// real-world consequence; Pola 127 (last-text-at-one-percent): confession +
// exact number + the text itself cut off mid-phrase (the flaw IS the joke).
// 123 chars, 26 words — inside the 91–150 winning band.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "For 3 years every 'love you' I sent your mum was autocorrect. I meant 'ok'. The last bar is gone and the cord is across the";

// Gate guard: one line, 1–200 chars, UTF-8 text — enforces the
// competition's one-line rule: no newline or carriage return anywhere,
// and no leading/trailing whitespace (which would smuggle blank lines
// or trailing blank space into the entry).
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.includes("\n") ||
  LINE.includes("\r") ||
  LINE !== LINE.trim() ||
  LINE.trim().length === 0
) {
  throw new Error("Line fails the gate: check length and single line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE + "\n", "utf8");

// Read-back verification: what landed on disk must byte-match the
// label plus exactly one trailing newline — fail loudly otherwise.
const onDisk = readFileSync(entryPath, "utf8");
if (onDisk !== LINE + "\n") {
  throw new Error(
    `Read-back mismatch: entry.txt is ${onDisk.length} bytes, expected ${LINE.length + 1} bytes (label + trailing newline).`,
  );
}
console.log(`Wrote entry.txt (${LINE.length} chars, ${LINE.split(/\s+/).length} words)`);
console.log(`Verified read-back: ${onDisk.length - 1} chars + trailing newline, 1 line`);
