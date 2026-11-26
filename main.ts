// The One-Liner Groan-Off — entry program.
//
// Writes one original one-line dad joke to /output/entry.txt.
// The gate checks the file is UTF-8 text of 1 to 140 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const JOKE =
  "I offered the turkey a Black Friday deal; it said, 'That\u2019s a raw deal, Dad \u2014 I\u2019m already roasted.'";

// Why this line: a Black Friday "raw deal" offered to a turkey that is
// already roasted — the deal flips because a roasted bird cannot be raw,
// and the turkey answers back as "Dad". Double pun ("raw deal" / "roasted"),
// one clean move, 98 of the 140 allowed characters.

const MAX_CHARS = 140;

if (JOKE.length < 1 || JOKE.length > MAX_CHARS) {
  throw new Error(`entry is ${JOKE.length} chars, must be 1-${MAX_CHARS}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");

// Read-back self-check: the file the grader reads must hold exactly the joke.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== JOKE) {
  throw new Error("entry.txt does not match the joke");
}
console.log(`wrote /output/entry.txt (${JOKE.length} chars)`);
