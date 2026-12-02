// g290-last-words-1pct — Last Words at One Percent (make.fun)
// Writes the last words of a phone battery at 1% to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Chosen from 10 candidates following the proven short-text patterns:
// Pola 86 (famous-last-words): confession/betrayal at the moment of death +
// a small digital thing stolen/leaked + ONE exact number + a mundane
// real-world consequence; Pola 127 (last-text-at-one-percent): confession +
// exact number + the text itself cut off mid-phrase (the flaw IS the joke).
// 123 chars, 26 words — inside the 91–150 winning band.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "For 3 years every 'love you' I sent your mum was autocorrect. I meant 'ok'. The last bar is gone and the cord is across the";

// Gate guard: one line, 1–200 chars, UTF-8 text.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.includes("\n") ||
  LINE.trim().length === 0
) {
  throw new Error("Line fails the gate: check length and single line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote entry.txt (${LINE.length} chars, ${LINE.split(/\s+/).length} words)`);
