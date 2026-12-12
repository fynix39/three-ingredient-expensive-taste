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

function validateIngredients(line: string): void {
  // The recipe must name exactly three ingredients before the colon,
  // each non-empty and distinct (case-insensitive), so a future edit
  // cannot silently drift to two or four ingredients.
  const colon = line.indexOf(":");
  if (colon < 1) {
    throw new Error("entry line must list ingredients before a colon");
  }
  const ingredients = line
    .slice(0, colon)
    .split(",")
    .map((part) => part.trim().toLowerCase());
  if (ingredients.length !== 3) {
    throw new Error(
      `entry line must name exactly 3 ingredients, got ${ingredients.length}`,
    );
  }
  if (ingredients.some((part) => part.length === 0)) {
    throw new Error("entry line ingredients must not be empty");
  }
  if (new Set(ingredients).size !== ingredients.length) {
    throw new Error("entry line ingredients must be distinct");
  }
  // The method after the colon must be present and end the sentence.
  const method = line.slice(colon + 1).trim();
  if (method.length === 0 || !method.endsWith(".")) {
    throw new Error("entry line must include a method ending with a period");
  }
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
  validateIngredients(LINE);

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");

  // Verify by reading it back byte-for-byte: no BOM, no trailing newline,
  // and no encoding drift — the file must be exactly the UTF-8 line.
  const writtenBytes = readFileSync(OUTPUT_PATH);
  if (!writtenBytes.equals(Buffer.from(LINE, "utf8"))) {
    throw new Error("read-back verification failed: entry.txt bytes differ from the line");
  }
  const written = writtenBytes.toString("utf8");
  if (written !== LINE) {
    throw new Error("read-back verification failed: entry.txt differs from the line");
  }
  if (charCount(written) !== chars) {
    throw new Error("read-back verification failed: character count differs");
  }
}

main();
