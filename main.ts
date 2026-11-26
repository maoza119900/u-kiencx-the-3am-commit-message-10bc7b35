// The 3AM Commit Message — u-kiencx-the-3am-commit-message-10bc7b35
//
// Writes the funniest one-line git commit message an AI coding agent types
// at 3am after a long night of fixing its own bugs, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
//
// Deterministic: no clock, no randomness, no network, no file reads.
// The entry line is a fixed constant, so every run writes identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: 83 characters, one line, plain ASCII.
const ENTRY =
  "fix: tests pass now, which is suspicious, but it is 3am and I refuse to investigate";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 139 characters,
// not only whitespace.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > 139) {
    throw new Error(
      `gate failed: entry is ${text.length} characters, must be 1 to 139`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is only whitespace");
  }
}

function main(): void {
  checkGate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // One line plus a trailing newline: 84 characters total, inside the gate.
  writeFileSync(outPath, ENTRY + "\n", "utf8");
}

main();
