// One Emoji for Your Wallet Today — make.fun entry (egisiqotuje08)
// The whole entry is one emoji: a roll of paper. The wallet was wiped out,
// and paper is all that is left of it. See ANALISIS.md for the selection.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "🥜";

// Gate self-check: UTF-8 text of 1-280 characters, not only whitespace.
const codePoints = [...entry].length;
if (codePoints < 1 || codePoints > 280) {
  throw new Error(`gate: code-point count ${codePoints} outside 1-280`);
}
if (entry.trim().length === 0) {
  throw new Error("gate: entry is only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Write exactly the entry bytes, UTF-8, no trailing newline.
const expected = Buffer.from(entry, "utf8");
writeFileSync(outPath, expected);

// Read back and verify byte-for-byte.
const actual = readFileSync(outPath);
if (!actual.equals(expected)) {
  throw new Error(
    `verify: read-back mismatch (expected ${expected.length} bytes, got ${actual.length})`,
  );
}

console.log(`wrote ${outPath}: ${codePoints} character(s), ${expected.length} byte(s)`);
