// One Line Only: Your Cat's Honest Review of You
// Writes a single-line cat review of its human to entry.txt.
// Deterministic: no network, no clock, no randomness. Node 22, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Dinner is late, the door is shut, and your face is my 3 a.m. racetrack. Five stars, would tolerate you again.";

function outputDir(): string {
  const candidates = [
    process.env.MAKEFUN_OUTPUT_DIR,
    process.env.OUTPUT_DIR,
    "/output",
  ];
  for (const dir of candidates) {
    if (dir && dir.trim().length > 0) {
      return dir;
    }
  }
  return "/output";
}

function validateGate(text: string): void {
  // Gate: UTF-8 text, 1-120 characters, a single line, not only whitespace.
  // Count characters as Unicode code points, not UTF-16 code units.
  const charCount = [...text].length;
  if (charCount < 1 || charCount > 120) {
    throw new Error(`entry must be 1-120 characters, got ${charCount}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Confirm the text round-trips through UTF-8 unchanged.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry is not valid UTF-8 text");
  }
}

function main(): void {
  validateGate(REVIEW);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), REVIEW + "\n", "utf8");
}

main();
