import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Funniest Loading Screen Tip for Real Life Wins. Running this program writes the entry line to
// /output/entry.txt, where the competition's gate checks it and the judge
// compares it with rival lines on which tip is funnier and better fits the loading-screen voice.
const LINE =
  "Tip: Answer one email and two more will spawn; save your progress by pretending the inbox is a decorative fountain.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 160;

// The gate accepts 1 to 160 characters; refuse to write anything outside
// it, so an accidental edit can never produce an invalid entry.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > MAX_CHARS) {
  throw new Error(
    `line is ${charCount} characters, outside the 1-${MAX_CHARS} gate limit`,
  );
}

// The brief also caps the line at 25 words; enforce that here too.
const wordCount = LINE.trim().split(/\s+/).length;
if (wordCount > 25) {
  throw new Error(`line is ${wordCount} words, over the 25-word brief limit`);
}

// One line means one line: a stray newline would still pass the character
// gate but break the brief, so refuse it here too.
if (LINE.includes("\n")) {
  throw new Error("line contains a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");

// Read back what was written and compare verbatim: a mismatch means the
// entry on disk is not the line above, so fail here instead of letting the
// gate read a bad file.
if (readFileSync(OUTPUT_PATH, "utf8") !== LINE) {
  throw new Error("written entry does not match the line");
}

console.log(`${LINE} (${charCount}/${MAX_CHARS} characters)`);
