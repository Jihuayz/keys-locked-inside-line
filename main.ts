// Your Keys Locked Themselves Inside - one-sentence excuse.
//
// The keys get the microphone for exactly one sentence: a bit
// guilty, very self-serving, and oddly proud of the coat pocket
// they were left in. This program is deterministic, uses only
// the Node standard library, and touches no network.
//
// Before anything is written, the sentence is checked against
// the competition gate: UTF-8 text of 1 to 200 characters, not
// only white space, and a single sentence. Checking here means
// a careless future edit breaks the run loudly instead of
// quietly failing the scorer after submission.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse itself, in the keys' own voice. The everyday
// detail (grocery receipt, dead AA battery, a mint from 2023)
// is what makes it theirs rather than a generic apology, and
// the turn at the end - one quiet night, nobody jangling them
// awake at 6 a.m. - is the whole point of locking up.
const EXCUSE =
  'In our defence, you left us in the coat with the grocery receipt, the dead AA battery and a mint from 2023, so we locked ourselves inside for one quiet night where nobody jangles us awake at 6 a.m.';

// Count code points, which is how the gate counts characters;
// a plain .length would count UTF-16 units instead.
function characterCount(text: string): number {
  return [...text].length;
}

function checkGate(text: string): void {
  const count = characterCount(text);
  if (count < 1 || count > 200) {
    throw new Error(`entry is ${count} characters, outside the 1-200 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error('entry must not be only white space');
  }
  // One line, no padding: a stray newline or leading space
  // would waste gate characters and could read as a second
  // fragment to the judge, so refuse both outright.
  if (text !== text.trim() || /[\r\n]/.test(text)) {
    throw new Error('entry must be a single unpadded line');
  }
  // One sentence: exactly one run of sentence-ending
  // punctuation, and it must be the final character. The
  // "6 a.m." at the end is part of that final run's lead-in,
  // so count terminators that are followed by space or end.
  const terminators = text.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith('.')) {
    throw new Error('entry must be exactly one sentence ending in a full stop');
  }
  // The keys have to own the lock-in; an excuse that never
  // admits it is not an excuse on the subject at all.
  if (!text.includes('locked ourselves inside')) {
    throw new Error('the keys must own up to locking themselves inside');
  }
}

checkGate(EXCUSE);

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), EXCUSE + '\n', 'utf8');
console.log(`wrote entry.txt (${characterCount(EXCUSE)} characters)`);
