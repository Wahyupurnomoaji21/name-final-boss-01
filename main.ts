// Name the Final Boss — the name of a video game's final boss, and nothing else.
// The program writes that name to entry.txt and proves the file holds exactly
// it: one name, one to three words, 1-60 characters, no explanation attached.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The name. The final boss is the king the game never wrote: the chapter torn
// out of the book, the ruler whose name history refused to record, waiting at
// the end of everything to erase the rest of it too. It sounds like a title
// whispered in a throne room, not a label on a stat sheet — and it sticks
// after a single hearing, because every player has wondered what was left
// out of the story they just finished.
const NAME = "The Unwritten King";

const MIN_CHARS = 1;
const MAX_CHARS = 60;
const MIN_WORDS = 1;
const MAX_WORDS = 3;

function countChars(text: string): number {
  // Count code points, not UTF-16 units, so any wide character counts as one.
  return [...text].length;
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter((word) => word.length > 0).length;
}

function validate(name: string): { chars: number; words: number } {
  const chars = countChars(name);
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`name must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`);
  }
  if (name.trim().length === 0) {
    throw new Error("name must not be only whitespace");
  }
  if (name.includes("\n") || name.includes("\r")) {
    throw new Error("name must be exactly one line");
  }
  const words = countWords(name);
  if (words < MIN_WORDS || words > MAX_WORDS) {
    throw new Error(`name must be ${MIN_WORDS}-${MAX_WORDS} words, got ${words}`);
  }
  // The gate wants a name alone: no sentence, no slogan, no trailing
  // punctuation explaining it. A bare name is what the judge compares.
  if (/[.!?,;:]$/.test(name)) {
    throw new Error("name must carry no trailing punctuation");
  }
  // A boss name is words, not a code: letters and spaces only, so no digit
  // or symbol can smuggle a slogan past the gate.
  if (!/^[A-Za-z][A-Za-z ]*$/.test(name)) {
    throw new Error("name must contain only letters and spaces");
  }
  return { chars, words };
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") {
    return fromEnv;
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function main(): void {
  const { chars, words } = validate(NAME);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, NAME, "utf8");
  const back = readFileSync(target, "utf8");
  if (back !== NAME) {
    throw new Error("entry.txt does not match the name byte for byte");
  }
  console.log(`wrote ${chars} characters (${words} words) to ${target}`);
}

main();
