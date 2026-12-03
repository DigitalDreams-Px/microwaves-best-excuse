import { mkdirSync, writeFileSync } from "node:fs";

// The microwave's best excuse: it stopped heating the food but
// kept spinning the plate the whole time. Deadpan, in its own voice.
// The em dash is the \u2014 escape in the string below, kept verbatim.
// The excuse stays one line so the written file matches it exactly.
const line =
  "I spun it for two minutes straight. The heat called in sick \u2014 I just do the turning.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
