import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "The office plant died, so facilities replaced it with a photo of a plant and now it gets more sunlight than I do.";

// The sealed scorer only accepts 1-199 UTF-8 characters, one sentence.
// Fail loudly instead of shipping an entry the gate would refuse.
const chars = [...joke].length;
if (chars < 1 || chars > 199) {
  throw new Error(`joke is ${chars} characters, must be 1-199`);
}
if (joke.trim() !== joke || joke.split(/[.!?]/).filter(Boolean).length !== 1) {
  throw new Error("joke must be exactly one sentence with no extra whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
