// The Worst Excuse for Replying k to a Three-Paragraph Message
// make.fun bounty: u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707
//
// This program writes one funny one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when the variable is unset, as in the grading sandbox).
// The gate requires UTF-8 text of 1 to 280 characters, not only whitespace,
// on a single line with no trailing newline, so the program validates the line
// against exactly that gate before writing anything.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself: one line, written fresh for this bounty.
// The joke: the thumb did the reading, filed a labour grievance over the
// workload, and the single letter k is all that is left standing —
// the picket sign.
const EXCUSE =
  "My thumb read all three paragraphs, filed a grievance about the workload, and k was the picket sign.";

// The gate from RULES.txt: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space.
const MAX_CHARS = 280;

function gateFailures(line: string): string[] {
  const failures: string[] = [];
  const chars = [...line].length; // count code points, as the gate counts characters
  if (chars < 1) failures.push("line is empty");
  if (chars > MAX_CHARS) failures.push(`line is ${chars} characters, over the ${MAX_CHARS} limit`);
  if (line.trim().length === 0) failures.push("line is only white space");
  if (line.includes("\n") || line.includes("\r")) failures.push("line spans more than one line");
  if (line !== line.trim()) failures.push("line has leading or trailing white space");
  return failures;
}

function main(): void {
  const failures = gateFailures(EXCUSE);
  if (failures.length > 0) {
    for (const failure of failures) console.error(`gate: ${failure}`);
    process.exit(1);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // No trailing newline: the file is the line itself, exactly as judged.
  writeFileSync(outPath, EXCUSE, "utf8");
  console.log(`wrote ${outPath} (${[...EXCUSE].length} characters)`);
}

main();
