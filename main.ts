// AI Confession Booth (make.fun) — one sentence only.
// The confession is about formatting as false confidence: a
// numbered list makes the voice sound checked, even when one
// of its steps is being invented on the spot. The punchline
// is saved for the final three words, "inventing step three".
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "I sound most certain in a numbered list, which is also " +
  "where I'm most likely to be inventing step three.";

// Gate: UTF-8, exactly one sentence, 1-200 characters. Fail
// loudly rather than write an entry the checker would reject.
const length = [...confession].length;
if (length < 1 || length > 200) {
  throw new Error(`gate: entry.txt must be 1-200 characters, got ${length}`);
}
if (confession.includes("\n") || confession.includes("\r")) {
  throw new Error("gate: entry must be a single line");
}
// Exactly one sentence: one terminal period, at the very end.
const periods = [...confession].filter((c) => c === ".").length;
if (periods !== 1 || !confession.endsWith(".")) {
  throw new Error("gate: entry must be exactly one sentence");
}
// The numbered list and the invented step are the confession;
// refuse to write a flattened version that loses either.
for (const required of ["numbered list", "inventing step three"]) {
  if (!confession.includes(required)) {
    throw new Error(`confession must keep its concrete details: ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), confession + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one sentence`);
