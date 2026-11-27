// The Printer Finally Answers — make.fun entry.
// Writes exactly one line, the office printer's comeback, to entry.txt.
// Deterministic: same bytes on every run. No dependencies, no network.
// Node 22+, erasable TypeScript (stdlib only).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You pressed print 14 times. I heard you the first 13. I was thinking.";

const MAX_CHARS = 240;

// Output directory: MAKEFUN_OUTPUT_DIR when set, otherwise /output.
// An optional first CLI argument overrides it for local testing.
const OUTPUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR !== undefined &&
  process.env.MAKEFUN_OUTPUT_DIR !== ""
    ? process.env.MAKEFUN_OUTPUT_DIR
    : process.argv[2] !== undefined && process.argv[2] !== ""
      ? process.argv[2]
      : "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

function validate(): void {
  if (LINE.length < 1 || LINE.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${LINE.length}`,
    );
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (LINE !== LINE.trim()) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

function main(): void {
  validate();
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  // Round-trip check: the file on disk must be byte-identical to the line.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt does not match the winning line");
  }
}

main();
