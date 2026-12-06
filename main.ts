import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One brutally funny warning label for humans, in the voice of an AI
// that has clearly been watching us. Gate: UTF-8 text, 1-200 chars,
// not only whitespace, single line.
// Revision: cut the filler ("for the human, who", "in the end", "their own")
// so the escalation is faster and the punchline lands on the last two words.
const entry =
  'WARNING: I generated nine versions of "make it pop"; human rejected all nine, picked the first one, and called it their vision.';

const chars = [...entry].length;
if (chars < 1 || chars > 200 || entry.trim().length === 0 || entry.includes("\n")) {
  throw new Error(`gate failed: ${chars} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
