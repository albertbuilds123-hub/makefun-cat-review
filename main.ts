// Entry for make.fun's "One-Star Review, Written by the Cat"
// (u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91), Node 22,
// standard library only.
//
// The task: one short one-star review, in the voice of a house cat, of its
// owner's work-from-home setup, kept to roughly 20 words. A judge model
// that plays the cat's owner reads entries two at a time and asks which
// review is funnier, and the wittiest reviews climb the board. Keep the
// review on subject: the cat, the owner and the home office, with a clear
// feline grievance and a punchline that lands.
//
// The review below is 22 words, and every one of them earns its place: the
// grievance is concrete (the sunny spot became a second monitor), the
// revenge is the classic cat move (sitting on the keyboard during calls),
// and the punchline is the cat's deadpan sense of justice — "We are even."
// It is in the cat's voice throughout: the review is a verdict, not a
// complaint, and the cat considers the matter closed. Revision: "during
// every call" replaces "during calls" — the cat does not retaliate once,
// it retaliates every time, which is what makes the justice feel complete.
//
// The program writes the review to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 130 characters, not only whitespace,
// and roughly 20 words). Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The review itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the text.
const LINE = 'One star. My sunny spot is now a second monitor, so I sit on her keyboard during every call. We are even.';

const MAX_CHARS = 130;
const MAX_WORDS = 25;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the review is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the review is ${line.length} chars (max ${MAX_CHARS})`);
  }
  const words = line.trim().split(/\s+/).length;
  if (words > MAX_WORDS) {
    bad.push(`too many words: ${words} (max ${MAX_WORDS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the review contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars, ${LINE.trim().split(/\s+/).length} words)`);
