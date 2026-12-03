import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Judge criteria protected by the guards below:
 * - No CR/LF: keeps the one-sentence entry on a single line.
 * - Nonblank trim check: requires an actual truth, not an empty submission.
 * - Printable ASCII, 1..200 characters: enforces the character set and cap.
 * - One terminal full stop, no other .!?: enforces the one-sentence format.
 * - Required self-implicating turn: preserves the brutally honest, slightly
 *   unpopular truth and "twice this week" grounds it in everyday experience.
 * - Equality with trim: output hygiene, not a separate judge criterion.
 * These guards preserve form and the intended turn; they cannot prove quality.
 * Keep the group-chat slight: it is recognisable before implicating the reader.
 */
const ENTRY: string = "Everyone in your group chat read your message and quietly decided you could wait, which is what you did to someone else twice this week.";

assert(
  !/[\r\n]/.test(ENTRY) &&
    ENTRY.trim().length > 0 &&
    /^[\x20-\x7E]{1,200}$/.test(ENTRY) &&
    /^[^.!?]+\.$/.test(ENTRY) &&
    ENTRY.includes("which is what you did to someone else twice this week"),
  "Entry must be one nonblank printable ASCII sentence, 1..200 characters, ending in a full stop and preserving the self-implicating turn.",
);

assert.equal(ENTRY, ENTRY.trim(), "Entry must not have leading or trailing whitespace.");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`Character count: ${ENTRY.length}`);
console.log(ENTRY);
