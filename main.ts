import { mkdirSync, writeFileSync } from "node:fs";

/**
 * "One Sentence, One Unpopular Truth" — one line to /output/entry.txt.
 *
 * Judge brief, in its own order of weight: (1) it must be a single sentence
 * stating one brutally honest, slightly unpopular truth about everyday life,
 * work or the internet; (2) a reader must recognise their own day, job or
 * habits in it; (3) it must say the thing people half know and rarely admit,
 * not a platitude and not advice; (4) plain words, repeatable from memory,
 * no padding; (5) fresh rather than recycled.
 *
 * The line below is aimed at (3) by making the reader the hypocrite: the
 * grievance against the group chat only lands because they have done the
 * same thing. Nothing in it is advice, so it cannot read as a platitude.
 *
 * Gate: UTF-8 text, 1..200 characters, not only white space.
 */

const MAX_CHARS = 200;

// Concrete nouns do the work: "group chat", "your message", "twice this
// week". No abstraction ("people", "society") — criterion 2 needs a scene
// the reader has physically lived, not a theme.
const LINE =
  "Everyone in your group chat read your message and quietly decided you could wait, which is what you did to someone else twice this week.";

// The half that makes it unpopular: the accusation turns back on the reader.
// If an edit drops it, the line becomes a complaint about other people and
// misses criterion 3 entirely, so the build refuses instead.
const TURN = "which is what you did to someone else twice this week";

// Recycled premises this bounty family has already burned through; a drifting
// edit must not fall back into them.
const SATURATED =
  /\b(algorithm|screen time|doomscroll|capitalism|hustle|burnout|work[- ]life|social media is|nobody is watching|main character)\b/i;

function compose(): string {
  const text = LINE.normalize("NFC");

  // Gate, asserted before anything is written: a single line of text.
  if (/[\r\n]/.test(text)) throw new Error("gate: entry must be a single line");
  if (text.trim().length === 0) throw new Error("gate: entry is only white space");
  if (!/^[\x20-\x7E]+$/.test(text)) throw new Error("gate: entry must be printable ASCII");

  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) throw new Error(`gate: ${chars} chars outside 1..${MAX_CHARS}`);

  // Criterion 1: exactly one sentence. One terminal period, no other
  // sentence-ending punctuation followed by a space.
  if (!text.endsWith(".")) throw new Error("criterion 1: the line must close with a full stop");
  if (/[.!?]\s+\S/.test(text)) throw new Error("criterion 1: more than one sentence");

  if (!text.includes(TURN)) throw new Error(`criterion 3: lost the self-implicating turn "${TURN}"`);

  const hit = text.match(SATURATED);
  if (hit) throw new Error(`drift: fell into a recycled premise "${hit[0]}"`);

  return text;
}

const text = compose();
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, text);

console.log(`${[...text].length} chars / ${Buffer.byteLength(text, "utf8")} bytes`);
console.log(text);
