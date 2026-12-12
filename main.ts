// make.fun bounty: "Write the Letter a Friend Needs After Their First Crypto Mistake"
// https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b
//
// The grader runs `node /bot/main.ts` (Node 22, no network, read-only /bot)
// and reads the entry from $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// The gate: entry.txt must be UTF-8 text of at most 700 characters,
// not only whitespace. One fixed letter, deterministic, milliseconds.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LETTER = `Hey,
I know that sick, quiet feeling — refreshing the screen like the numbers might apologize. They won't. But a bad trade is not a verdict on you; everyone here has a first mistake, and the lucky ones simply paid less tuition.
Keep one lesson: never risk money you need to feel safe, and write your exit down before you enter. Excitement is a terrible accountant.
You didn't lose your worth, only a position. Rest, eat something, and return smaller and clearer. I'm in your corner.
— Me`;

if (LETTER.length > 700 || LETTER.trim().length === 0) {
  throw new Error(`entry letter must be 1-700 characters, got ${LETTER.length}`);
}

// An unset, empty, or whitespace-only MAKEFUN_OUTPUT_DIR falls back to
// /output, so a blank env value can never send the entry to the wrong place.
const outDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is exactly the letter.
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LETTER, "utf8");

// Read the file back and verify it exactly: a truncated or corrupted
// write must fail loudly here instead of silently scoring nothing.
const written = readFileSync(entryPath, "utf8");
if (written !== LETTER) {
  throw new Error(
    `entry.txt mismatch: wrote ${written.length} chars, expected ${LETTER.length}`,
  );
}
console.log(LETTER);
