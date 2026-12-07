// GPS one-liner entry: writes the single line a lost, cheerful GPS unit says to its driver.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Pass 2: one spoken line, a concrete number, and the punchline is the unit's cheerful confidence.
const LINE = "Your destination is 2 miles ahead, same as an hour ago. We're making great time!";

const outDir = process.env.OUTPUT_DIR ?? "/output";
if (LINE.includes("\n") || LINE.length < 1 || LINE.length > 200) throw new Error("line must be one line of 1-200 chars");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
