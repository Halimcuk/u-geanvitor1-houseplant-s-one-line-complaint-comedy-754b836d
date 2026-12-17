// Houseplant's one-line complaint: the text a monstera sends on day 7
// without water, after watching everyone else in the flat get some.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Day 7, Maya: the cactus got misted Tuesday, the cat gets bottled water, and you just Googled 'why is my monstera being dramatic?'";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  if (existsSync("/output")) return "/output";
  return "./output";
}

// Gate: UTF-8 text of 1 to 160 characters, not only white space.
if (line.trim().length === 0 || [...line].length > 160) {
  throw new Error(`entry line fails the gate: ${[...line].length} characters`);
}

const dir = outputDir();
// Create the output directory if missing; never remove it (the grader
// mounts /output as a volume, and removing a mount point fails).
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${line.length} characters to ${join(dir, "entry.txt")}`);
