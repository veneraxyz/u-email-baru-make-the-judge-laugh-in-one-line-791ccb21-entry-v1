import * as fs from "node:fs";
import * as path from "node:path";

const JOKE =
  "I told my last joke to a judge and he laughed so hard he overturned the verdict, the case, and his own chair.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("joke line must not be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("joke must be exactly one line");
  }
  if (line.length < 1 || line.length > 200) {
    throw new Error("joke must be 1-200 characters, got " + line.length);
  }
  for (let i = 0; i < line.length; i++) {
    const code = line.charCodeAt(i);
    if (code < 0x20 || code === 0x7f) {
      throw new Error("joke contains a control character at index " + i);
    }
  }
}

function main(): void {
  validate(JOKE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR
    ? path.resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "entry.txt");
  const written = JOKE + "\n";
  fs.writeFileSync(outPath, written, "utf8");
  const readBack = fs.readFileSync(outPath, "utf8");
  if (readBack !== written) {
    throw new Error("read-back mismatch: entry.txt does not match what was written");
  }
}

main();
