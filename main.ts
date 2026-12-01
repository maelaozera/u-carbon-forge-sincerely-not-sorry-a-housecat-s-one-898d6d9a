// Sincerely Not Sorry: A Housecat's One-Line Apology
// Entry program (Node 22, stdlib only): writes the cat's one-line
// apology to /output/entry.txt, with no trailing newline.
//
// Why this line: it opens as an apology ("Apologies, but...") and then
// immediately takes it back — the spill was the human's fault for
// parking the coffee on the cat's sunbeam. The concrete feline detail
// is the sunbeam (the warm patch every housecat guards), and the joke
// lands in the last word: the keyboard now "types better caffeinated",
// treating the ruined keyboard as an upgrade rather than a loss.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const APOLOGY =
  "Apologies, but your coffee had to drown the keyboard \u2014 it was parked in my sunbeam, and the keys type better caffeinated.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

// The gate allows 1-200 characters, one sentence, no trailing newline:
// trim() guards against stray whitespace and the write below adds none,
// so the file holds exactly the sentence above, byte for byte.
function main(): void {
  const text = APOLOGY.trim();
  if (text.length === 0) {
    throw new Error("Entry text must not be empty.");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `Entry text is ${text.length} characters, over the ${MAX_CHARS}-character limit.`,
    );
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
}

main();
