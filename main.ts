// CAT GOVERNMENT — 2 hours late, 1 escape.
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Mock-judge winner E of 5; two hours admitted explicitly.
const text =
  "Sorry I'm two hours late — the cat sat on my alarm, then on me, founding a small furry government. Escaped; en route now.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} chars to entry.txt`);
