import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = 'My agent read 400 skills, debugged a blank page, then asked me how to open a terminal. It is not artificial intelligence, it is aggressively curated confidence.';

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`bad entry length: ${LINE.length}`);
}

// Grader supplies MAKEFUN_OUTPUT_DIR; /output is the fallback.
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), `${LINE}\n`, 'utf8');
// One roast line; the grader reads entry.txt only.
console.log(`wrote ${LINE.length} chars to ${join(out, 'entry.txt')}`);
