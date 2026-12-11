// The 3-Ingredient Home Recipe That Tastes Expensive
// Entry for https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f
//
// One line: a 3-ingredient home recipe that tastes expensive.
// Three ordinary ingredients, one small trick — smash boiled potatoes and
// fry them in foaming garlic butter until the edges shatter.
//
// Deterministic, stdlib only, no network, nothing read from outside the repo.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Smashed potatoes, garlic, butter: crush boiled potatoes, fry in foaming garlic butter until the edges shatter, shower with flaky salt.";

const OUTPUT_PATH = "/output/entry.txt";

function charCount(text: string): number {
  // Count Unicode code points, so multi-byte characters count once.
  return [...text].length;
}

function main(): void {
  // Gate: UTF-8 text, 1 to 160 characters, not only whitespace.
  const chars = charCount(LINE);
  if (chars < 1 || chars > 160) {
    throw new Error(`entry line must be 1-160 characters, got ${chars}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  // Exactly one line: no newline characters.
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry line must be a single line");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");

  // Verify by reading it back: the file must contain exactly the line.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== LINE) {
    throw new Error("read-back verification failed: entry.txt differs from the line");
  }
  if (charCount(written) !== chars) {
    throw new Error("read-back verification failed: character count differs");
  }
}

main();
