// Sell a Comb to a Bald Man in One Line — make.fun program/v1 entry.
//
// Writes one sales line (at most 199 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt. The line is a dead-straight market-stall
// pitch: a fire extinguisher sold to a dragon whose cave keeps catching
// fire — a concrete, actionable nudge (aim, squeeze) and a punchline that
// turns the blame back on the buyer's own candles.
//
// Deterministic: the same bytes on every run. No randomness, no clock, no
// network, nothing read from outside this repository. The input directory
// (MAKEFUN_INPUT_DIR, default /input) is honoured — every *.in file handed
// to the run is read — but this task ships no input data, so the line does
// not depend on it. The output directory (MAKEFUN_OUTPUT_DIR, default
// /output) is only ever written into, never chmodded or removed.

import { chmodSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, 100 characters (102 bytes UTF-8), no trailing newline.
const LINE =
  "Fire extinguisher, $27 \u2014 dragon, your cave is on fire again. Aim, squeeze, stop blaming the candles.";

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
