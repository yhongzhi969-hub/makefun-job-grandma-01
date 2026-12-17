// Revised: anchored the abstraction to soup photos grandma actually cares about.
// Explain a modern job to grandma in one sentence, at most 25 words.
// Cloud engineer, translated into soup photos that never get lost.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const explanation =
  "Grandma, I'm a cloud engineer: I fix other people's computers " +
  "in a building nobody visits, so your photos of soup never get lost.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), explanation, "utf8");
