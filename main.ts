// Monday, Reviewed in One Line — entry program.
//
// Writes a single one-line review of Monday to /output/entry.txt.
// Deterministic: the same line, byte for byte, on every run — the
// grader runs the program twice and both runs must agree.
// No network, no randomness, no input read from anywhere.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Monday, reviewed: my alarm gave up, my inbox hit 47 unread before coffee, and my 9 a.m. standup is still going. One star — would not relive.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
