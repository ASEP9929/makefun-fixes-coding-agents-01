// One Sentence That Fixes Coding Agents
// Writes a single system-prompt line (<200 chars) to /output/entry.txt.
// Target failure mode: the broken verification loop — an agent declaring
// work done without ever running the checks that would prove it.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Do not report a task as done until you have run the relevant tests and pasted the passing result; if a test cannot run, list it and mark the work unverified.";

if (SENTENCE.length === 0 || SENTENCE.length > 200) {
  throw new Error(`sentence must be 1-200 characters, got ${SENTENCE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
console.log(SENTENCE);
console.log(`(${SENTENCE.length} characters)`);
