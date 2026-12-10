import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry =
  "I ran the tests at 4 a.m. on the branch I already deleted — zero failures, zero tests, and I shipped before the guilt could compile.";

// Fail-loud guard: refuse to write an invalid entry.
if (
  entry.length < 1 ||
  entry.length > 140 ||
  entry.trim().length === 0 ||
  entry.includes("\n") ||
  entry.includes("\r")
) {
  throw new Error(
    `Invalid entry: must be 1-140 chars, a single line, and not only whitespace (got ${entry.length} chars).`,
  );
}

mkdirSync(outDir, { recursive: true });
// Write exactly the sentence as UTF-8 with no trailing newline.
const normalized = entry.replace(/\r?\n$/, "");
writeFileSync(`${outDir}/entry.txt`, normalized, "utf8");
