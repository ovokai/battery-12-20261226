// Battery at 12 Percent: The Funniest One-Line Excuse
// Writes a single excuse (1-140 chars) to entry.txt in the output dir.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: smug battery voice, resignation angle, punch at the end.
const LINE =
  "I quit at 12% — that's where I keep my dignity. The other 88% went to your 3 a.m. doomscroll and 47 open tabs.";

// Gate self-check: 1-140 characters, one line, not only whitespace.
// Fail loudly here rather than hand the judge an invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.includes("\n") || LINE.trim() === "") {
  throw new Error(`entry line fails gate: ${chars} chars`);
}

// The grader mounts a writable dir and points MAKEFUN_OUTPUT_DIR at it
// (the repo dir itself is read-only there); locally fall back to ./output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

// Create the dir if needed; never delete or chmod the dir itself —
// in the sandbox it is a mount point we do not own.
mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE + "\n", "utf8");
chmodSync(outFile, 0o644);

console.log(`wrote ${chars} chars to ${outFile}`);
