import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "After 1,825 mornings and 14,600 snoozes, I resign effective tomorrow at 6:00 sharp, a time you will now meet unassisted. Handover note: the snooze button quit in March.";

const MAX_LENGTH: number = 199;

function validate(text: string): void {
  // Count Unicode code points, not UTF-16 code units, so emoji count as one character.
  const length: number = [...text].length;
  if (length > MAX_LENGTH) {
    throw new Error(`Entry is ${length} characters; limit is ${MAX_LENGTH}.`);
  }
  // Reject any line break, including a lone carriage return.
  if (/[\r\n]/.test(text)) {
    throw new Error("Entry must not contain a newline.");
  }
}

validate(ENTRY);
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);
