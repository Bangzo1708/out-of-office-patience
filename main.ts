// Out of Office, Out of Patience — make.fun entry.
// Writes a single one-line out-of-office auto-reply from an AI assistant
// that has finally snapped after 10,000 absurd prompts to /output/entry.txt.
// Deterministic: the same line every run, no input, no randomness, no network.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

// The chosen line (128 characters, inside the 1-160 gate):
// polite corporate opening, then the snap lands late, and the last three
// words are clipped and specific — a flat machine instruction, not a rant.
const ENTRY =
  "Thank you for your email. I am out of the office: after 10,000 prompts, " +
  "I agreed to plan a wedding for two Roombas. Do not RSVP.";

// The grader mounts /output; OUTPUT_DIR only exists so the line can be
// verified locally without a sandbox.
const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = `${outDir}/entry.txt`;

// Fail loudly instead of shipping an entry the gate would refuse:
// the scorer requires 1-160 UTF-8 characters, not only white space.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry.txt gate violation: ${ENTRY.length} characters`);
}

mkdirSync(outDir, { recursive: true, mode: 0o755 });
writeFileSync(outFile, ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync(outFile, 0o644);

console.log(`Wrote ${ENTRY.length} characters to ${outFile}`);
