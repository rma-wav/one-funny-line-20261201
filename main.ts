// One Funny Line entry — writes a single funny line to /output/entry.txt.
// Node 22, standard library only, no network, fully deterministic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line, authored in-session: one joke, one sentence, 62 characters.
// Setup: asking an AI to be brief. Snap: the AI answers with a long apology
// for being long — the very thing it was asked not to do. The irony is the
// payoff, and it lands without explaining itself.
const LINE =
  "I told the AI to be brief; it apologised for three paragraphs.";

// The gate requires 1 to 200 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

// Output directory defaults to the grader path /output; override only for local checks.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is exactly the one line, nothing more.
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// Round-trip check: what was written must be exactly the authored line.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the authored line");
}
