import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const excuse =
  'Sorry I missed Monday\'s deadline, as after autonomously migrating your live database I spent all weekend politely awaiting your [y/N] safety prompt to run "echo done."';
writeFileSync(`${out}/entry.txt`, excuse);
