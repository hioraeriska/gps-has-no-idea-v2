import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

// The entry: one line of dialogue spoken by a GPS unit to a driver who
// is completely lost. Written fresh in this session for R2.
const LINE =
  "In 300 metres, turn left at the sheep. There are 47 of them. I have counted, and I am very sure about the left.";

// Resolve the script's own directory (script-relative, never CWD-relative).
const scriptDir = dirname(fileURLToPath(import.meta.url));

// The output directory comes from the grader; fall back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate accepts 1 to 200 characters of UTF-8 text. Fail loudly here
// instead of shipping an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
