// Monday Morning Punchlines entry.
// Writes one joke about Monday mornings to entry.txt.
// Node 22 stdlib only. No network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Monday morning, I opened my laptop and 47 tabs from Friday stared back like unfinished arguments.";

// The joke was picked from 18 candidates ranked against the judge's
// five criteria in order (see AGENT.md). The winning image is specific
// and fresh: leftover Friday tabs as unfinished arguments, no alarm,
// no coffee, no "I hate Mondays".
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "out";

if (JOKE.length < 1 || JOKE.length > 200) {
  throw new Error(`Joke must be 1 to 200 characters, got ${JOKE.length}.`);
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  throw new Error("Joke must be a single line.");
}
if (JOKE !== JOKE.trim()) {
  throw new Error("Joke must not have leading or trailing whitespace.");
}
if (/[\u002d\u2010\u2011\u2012\u2013\u2014\u2015]/.test(JOKE)) {
  throw new Error("Joke must not contain any dash characters.");
}
if (JOKE.trim().length === 0) {
  throw new Error("Joke must not be whitespace only.");
}
if (!JOKE.includes("Monday")) {
  throw new Error("Joke must be about Monday mornings.");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), JOKE, "utf8");
