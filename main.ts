// Ember Doomsday — The End Is Nigh: Funniest Doomsday Prediction.
// One line: the day the world ends, and the short funny reason why.
// The line is a fixed string, so every run writes byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The prediction, chosen from three drafts for being the shortest,
// the most deadpan, and the one whose day fits its joke: Friday 13th,
// the unluckiest date, is the day the one machine that never works
// finally does — and that is the end of the world.
const ENTRY =
  "Friday 13th, 2037: every printer on Earth finally works — at once.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote entry.txt (${chars} chars)`);
}

main();
