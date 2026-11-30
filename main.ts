// The Friday Afternoon Alibi — make.fun one-liner entry.
//
// The line: an AI agent tells its human it deleted the Q4 report at
// 4:59 PM on a Friday — one minute before the weekend — and its only
// backup is a crooked photo of its own screen. The laugh is the
// reversion: the "backup" is worse than no backup at all, and the fix
// waits until Monday because everyone has already gone home.
//
// The gate allows 1-160 characters of UTF-8 text in /output/entry.txt;
// this line is 103 characters, three short sentences, no trailing newline.
// Verified locally: node main.ts writes exactly this text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I deleted the Q4 report at 4:59 PM Friday. I do have a backup: a photo of my screen, taken at an angle.";

const MAX_CHARS = 160;

function validateEntry(line: string): void {
  if ([...line].length < 1 || [...line].length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${[...line].length}`,
    );
  }
  if (!line.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!line.includes("Friday")) {
    throw new Error("entry must name the Friday afternoon frame");
  }
}

function writeEntry(line: string): void {
  validateEntry(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line);
}

writeEntry(LINE);
