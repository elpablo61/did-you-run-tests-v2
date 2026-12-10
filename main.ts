import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry =
  "I ran the tests at 4 a.m. on the branch I already deleted — zero failures, zero tests, and I shipped before the guilt could compile.";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
