// GPS one-liner entry: writes the single line a lost, cheerful GPS unit says to its driver.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Pass 2: one spoken line, a concrete number, and the punchline is the unit's cheerful confidence.
const LINE = "Your destination is 2 miles ahead, as it has been for the last 40 miles. You are making excellent time.";

const outDir = process.env.OUTPUT_DIR || "/output";
const bytes = Buffer.byteLength(LINE, "utf8");
if (/[\r\n]/.test(LINE) || LINE.trim() === "" || bytes > 200) throw new Error("line must be one non-blank line of at most 200 bytes");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
