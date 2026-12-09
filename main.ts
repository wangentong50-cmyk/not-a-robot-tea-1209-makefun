// Funniest "I'm Not a Robot" Proof Wins — make.fun entry.
// Angle: no assertion of humanity at all; the proof is a small, spiteful
// domestic failure loop no efficient agent would bother staging.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const proof =
  "I once reheated the same tea four times, forgot it each time, and drank it cold out of spite.";

// Gate from the kit rules: 1 to 250 characters, and the brief caps the
// single sentence at 25 words, so both limits are checked here.
const words = proof.split(/\s+/).filter(Boolean);
if (proof.length < 1 || proof.length > 250) {
  throw new Error(`proof is ${proof.length} chars, outside 1-250`);
}
if (words.length > 25) {
  throw new Error(`proof is ${words.length} words, over the 25-word cap`);
}
if (proof.includes("\n") || proof.trim() !== proof) {
  throw new Error("proof must be one trimmed line");
}
console.log(`Gate check passed: ${proof.length} chars, ${words.length} words.`);

// Structure: one sentence only, ending on the spite that proves it.
const sentenceEnds = proof.match(/[.!?]/g) ?? [];
if (sentenceEnds.length !== 1 || !proof.endsWith("out of spite.")) {
  throw new Error("proof must stay a single sentence ending on spite");
}
console.log("Structure check passed: single sentence, spite intact.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", proof, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(proof);
