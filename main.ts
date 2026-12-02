import { mkdirSync, writeFileSync } from "node:fs";

// Entry for "Adulthood, Reviewed in One Sentence"
// (u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0).
// One specific adult experience, reviewed like a disappointed buyer:
// staying up late to claw back a little freedom, then paying for it
// the next morning. The joke is the transaction: freedom bought at
// night, billed at dawn, in the currency of sleep and a sore back.
const ENTRY =
  "One star: I stay up late for freedom, then pay for it at dawn with an alarm and a backache.";

// The gate requires 1-160 UTF-8 characters, not only whitespace,
// and the task caps the entry at 25 words.
const words = ENTRY.trim().split(/\s+/).length;
if (
  ENTRY.length < 1 ||
  ENTRY.length > 160 ||
  ENTRY.trim().length === 0 ||
  words > 25
) {
  throw new Error(
    `entry fails the gate: ${ENTRY.length} chars, ${words} words`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
