// Late Line, Big Laugh — one-line excuse for being late to work.
// The program writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). Fully deterministic: no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "A goose claimed the crosswalk and, legally speaking, I had no counterargument.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
