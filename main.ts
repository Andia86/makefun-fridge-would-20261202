import { mkdirSync, writeFileSync } from "node:fs";

// The funniest thing your fridge would say, picked by a head-to-head
// judging pass against the contest brief: the fridge in its own voice.
const LINE = "That container in the back has started paying rent.";

const MAX_CHARS = 140;

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1..${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const bytes = Buffer.byteLength(line, "utf8");
  if (bytes !== line.length) {
    throw new Error("entry must be plain ASCII so characters and bytes agree");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

main();
