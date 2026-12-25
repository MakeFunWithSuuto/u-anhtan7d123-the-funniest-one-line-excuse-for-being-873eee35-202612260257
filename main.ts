import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const EXCUSE =
  "Sorry I'm late: my badge wouldn't scan, I sent all-staff an honest goodbye, and spent an hour un-resigning once I saw it was my gym card.";

function validateExcuse(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("Excuse must not be empty or whitespace only.");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("Excuse must be a single line.");
  }
  const charCount = [...trimmed].length;
  if (charCount < 1 || charCount > MAX_CHARS) {
    throw new Error(`Excuse length ${charCount} exceeds 1..${MAX_CHARS}.`);
  }
  return trimmed;
}

function main(): void {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");
  const text = validateExcuse(EXCUSE);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, text, { encoding: "utf8" });
}

main();
