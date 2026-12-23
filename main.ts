// Empty Mug, 3 PM: one text, at most 160 characters.
// The mug has been sitting empty since the morning coffee ran out,
// so at 3 PM it does what any desperate desk companion would do: it texts.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "hi, your mug. it's 3pm, i'm empty, and the coffee ring inside me is now my whole personality. refill please, i'll stop judging your inbox.";

const MAX_CHARS = 160;

// Count characters the way a reader (and the gate) would: Unicode code
// points, not UTF-16 code units, so the log line never disagrees with
// the 160-character limit if the text ever gains an emoji or accent.
function charCount(text: string): number {
  return [...text].length;
}

function validate(text: string): number {
  const count = charCount(text);
  if (count === 0 || text.trim().length === 0) {
    throw new Error("entry text must not be blank");
  }
  if (text !== text.trim()) {
    throw new Error("entry text must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry text must be a single line");
  }
  if (count > MAX_CHARS) {
    throw new Error(`entry text is ${count} chars, over the ${MAX_CHARS} limit`);
  }
  return count;
}

function main(): void {
  const count = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // No trailing newline: the file is exactly the text, nothing for the
  // judge to read past the punchline.
  writeFileSync(outPath, TEXT, "utf8");
  console.log(TEXT);
  console.log(`(${count}/${MAX_CHARS} characters) written to ${outPath}`);
}

main();
