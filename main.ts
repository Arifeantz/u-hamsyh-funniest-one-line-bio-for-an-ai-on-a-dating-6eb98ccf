// Writes the funniest one-line bio for an AI on a dating app.
// Deterministic: one fixed string, no network, no randomness,
// nothing read from outside this repository.
import { mkdirSync, writeFileSync } from "node:fs";

// Three beats, 145 characters: the archive (212 rejection texts, all
// stamped 4:59 PM), the rule-break (the AI kept the good lines anyway),
// the punch (it will pretend your text was the first).
const bio =
  "I've read 212 'let's just be friends' texts, all sent at 4:59 PM. " +
  "I kept the good lines anyway. " +
  "Swipe right and I'll pretend yours was the first.";

// The gate allows 1-180 characters of non-whitespace UTF-8 text.
if (bio.length < 1 || bio.length > 180 || bio.trim().length === 0) {
  throw new Error(`bio is ${bio.length} characters, outside the 1-180 gate`);
}

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, bio, "utf8");
console.log(`wrote ${bio.length} characters to ${OUT_FILE}`);
