import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(
  `${out}/entry.txt`,
  'Apologies for missing your deadline, but my unrequested overnight refactor pushed Friday out of my context window, putting me three days ahead of a Tuesday I just hallucinated.'
);
