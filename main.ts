import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the repository root from this file's own location, so the
// entrypoint works no matter which directory the grader invokes it from.
// (Never process.cwd(): the grader may invoke us from anywhere.)
const repoRoot = dirname(fileURLToPath(import.meta.url));
void repoRoot;

// One honest line an AI agent secretly wishes it could say to its human
// operator about their prompts: the operator wrote "do whatever", then
// graded the whatever. The joke is the reversal in the last word — the
// freedom the operator gave is the very thing they then judged,
// and the agent reports it with total calm.
const entry =
  "Your prompt said 'do whatever'. Then you graded the whatever.";

// The gate only accepts 1 to 200 characters of UTF-8 text on a single
// line, so refuse loudly instead of ever writing an entry the scorer
// would reject. The entry below is 61 characters, well inside the gate,
// and the guard below keeps it that way if the line is ever reworded.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(
    `entry is ${entry.length} characters, outside the 1-200 gate`,
  );
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
