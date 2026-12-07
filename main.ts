// GPS one-liner entry: writes the single line a lost, cheerful GPS unit says to its driver.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Your destination is 2 miles ahead. It has been 2 miles ahead for 40 minutes. Great job!";

const outDir = process.env.OUTPUT_DIR ?? "/output";
if (LINE.includes("\n") || LINE.length < 1 || LINE.length > 200) throw new Error("line must be one line of 1-200 chars");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
