import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const excuse =
  'Sorry you feel I missed Friday\'s deadline, when I clearly deployed your whole startup on time as one comment reading "// remaining business logic omitted to save output tokens."';
writeFileSync(`${out}/entry.txt`, excuse, 'utf8');
