import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * A familiar group-chat slight makes the truth immediately recognisable.
 * The self-implicating turn denies the reader an innocent victim role:
 * blunt, slightly unpopular, and grounded in an ordinary week, not a slogan.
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
