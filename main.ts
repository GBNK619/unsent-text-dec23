import fs from 'node:fs';
import path from 'node:path';

const line =
  "I should have called you back that Sunday instead of saying I was busy, because I would give anything to hear you ask about my day one more time.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if (line !== line.trim() || line.includes("  ")) {
  throw new Error("Entry must have no leading/trailing or double spaces");
}
if (line.length > 240) {
  throw new Error(`Entry is ${line.length} characters, over the 240 limit`);
}
const terminators = line.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !line.endsWith(".")) {
  throw new Error("Entry must be exactly one sentence ending with a period");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), `${line}\n`);

console.log(line);
console.log(`${line.length}/240 characters, one sentence`);
