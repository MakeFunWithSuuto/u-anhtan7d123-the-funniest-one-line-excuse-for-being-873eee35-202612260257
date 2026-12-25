import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

// One premise, one turn: a team-building exercise done alone, then the blame
// lands on the listener in the last words. The injury that caused the delay is
// left unsaid so the listener gets to picture the landing. There is no clock
// time: "at eight" made it sound like a scheduled session that people skipped.
const PREMISE = "Sorry I'm late, I did a trust fall in the parking lot";
const TURN = "and none of you were there.";
const EXCUSE = `${PREMISE} ${TURN}`;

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
