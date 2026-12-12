// Funniest Loading Screen Tip for Real Life Wins.
//
// Games pause the action to offer survival advice. Adult life could
// use the same courtesy, especially around email: every reply seems
// to summon two fresh messages, so the sane strategy is to treat
// the inbox as scenery.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const tip =
  "Tip: Answer one email and two more will spawn; save your progress by pretending the inbox is a decorative fountain.";

// Two separate caps apply here. The gate counts characters and
// allows at most 160, while the brief itself limits the tip to
// 25 words. Both get checked before anything is written.
const MAX_CHARS = 160;
const MAX_WORDS = 25;

const chars = [...tip].length;
const words = tip.split(/\s+/).filter(Boolean).length;

if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`tip has ${chars} characters, limit is ${MAX_CHARS}`);
}
if (words > MAX_WORDS) {
  throw new Error(`tip has ${words} words, limit is ${MAX_WORDS}`);
}
if (/[\r\n]/.test(tip)) {
  throw new Error("a loading screen tip fits on one line");
}
if (!tip.startsWith("Tip:")) {
  // The loading-screen voice is the whole joke; keep the prefix.
  throw new Error("tip should open with the loading-screen prefix");
}

const target = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(target, tip, { encoding: "utf8" });

// Verify the round trip: what landed on disk must equal the tip
// above, byte for byte, or the entry is not what was intended.
const onDisk = readFileSync(target, "utf8");
if (onDisk !== tip) {
  throw new Error("entry.txt content differs from the tip");
}

console.log(tip);
console.log(`(${chars}/${MAX_CHARS} chars, ${words}/${MAX_WORDS} words)`);
