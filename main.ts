import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
// latin1 keeps one char per byte. Every pattern names ASCII only, and a
// byte at or above 128 is no word character here, same as the UTF-8 text.
const inp = process.env.MAKEFUN_INPUT_DIR || '/input';
const outd = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inp)[0];
const done = readFileSync(inp + '/' + name, 'latin1')
  .replace(/(?:sk|pk|mfk)_[-\w]{12,}/g, '[KEY]')
  .replace(/[\w.%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
  .replace(/\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/g, '[CARD]');
try {
  writeFileSync(outd + '/' + name.slice(0, -3) + '.out', done, 'latin1');
} catch {
  mkdirSync(outd, { recursive: true });
  writeFileSync(outd + '/' + name.slice(0, -3) + '.out', done, 'latin1');
}
