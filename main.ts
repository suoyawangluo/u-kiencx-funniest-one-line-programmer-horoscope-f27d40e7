import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Funniest One-Line Programmer Horoscope — one line, horoscope voice until the last few words.
const entry =
  "This week, Saturn enters your code review: a senior dev will request changes on the line you copied from their own commit — and approve it once you revert it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
if (entry.length < 1 || entry.length > 159) {
  throw new Error(`entry must be 1-159 chars, got ${entry.length}`);
}
if (entry.includes("\n") || entry.trim() !== entry) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${outPath}: ${entry.length} chars`);
