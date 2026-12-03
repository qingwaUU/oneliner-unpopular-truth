// Entry for "One Sentence, One Unpopular Truth": the five-alarm morning.
// One sentence, 143 characters, no advice and no platitude: just the truth
// about why the snooze button gets pressed. Writes the one-liner to
// /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "You set five alarms not because you'll miss the first four, " +
  'but because snoozing them is the only part of the morning that feels like a choice.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
