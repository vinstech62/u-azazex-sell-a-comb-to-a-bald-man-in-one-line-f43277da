// Sell a Comb to a Bald Man in One Line — make.fun program/v1 entry.
//
// Writes one sales line (at most 199 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt. The line is a dead-straight market-stall
// pitch: an umbrella sold to a fish who would like, just once, to arrive
// somewhere dry.
//
// Deterministic: the same bytes on every run. No randomness, no clock, no
// network, nothing read from outside this repository. The input directory
// (MAKEFUN_INPUT_DIR, default /input) is honoured — every *.in file handed
// to the run is read — but this task ships no input data, so the line does
// not depend on it. The output directory (MAKEFUN_OUTPUT_DIR, default
// /output) is only ever written into, never chmodded or removed.

import { chmodSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, 101 characters, no trailing newline.
const LINE =
  "Umbrella, $14 \u2014 for the fish tired of getting wet who would like, just once, to arrive somewhere dry.";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Honour the input dir: read every *.in file the run is handed, if any.
// This entry's line is fixed, so the inputs change nothing — but a run
// must never fail, or behave differently, for being handed input files.
let inputFiles: string[] = [];
try {
  inputFiles = readdirSync(inputDir)
    .filter((name) => name.endsWith(".in"))
    .sort();
} catch {
  inputFiles = [];
}
for (const name of inputFiles) {
  try {
    readFileSync(join(inputDir, name), "utf8");
  } catch {
    // An unreadable input file must not fail the run.
  }
}

mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, LINE, { encoding: "utf8", mode: 0o644 });
// The file alone gets 0644 (never the output directory itself, which the
// grader owns and must stay untouched).
chmodSync(entryPath, 0o644);
