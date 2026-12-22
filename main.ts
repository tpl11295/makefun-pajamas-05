// One Line: The Funniest Excuse for Wearing Pajamas All Day.
// Mechanism: concrete-time escalation + deadpan pact of silence.
// A timed confession (9 a.m. -> 9:04) with specific numbers, then a
// payoff that treats the four minutes as a secret both sides agreed
// to keep. No pants personification, no WFH cliche, no laundry day,
// no "the bed won't let me go" — the joke is about me, not the pants.
import { writeFileSync, mkdirSync } from "node:fs";

// The line is built from three beats so each one can be checked
// separately; the joined output is byte-identical to the single string.
const ATTEMPT = "I put real pants on at 9 a.m.";
const COLLAPSE = "took them off at 9:04";
const PACT = "and we've agreed never to speak of it again.";
const LINE = `${ATTEMPT}, ${COLLAPSE}, ${PACT}`;

// Gate: exactly one line, 1-200 characters, non-empty.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 chars, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote entry.txt, ${LINE.length} chars`);
