// Contrast check over the token pairs used for text (task 0.19, WCAG 2.2 AA).
// Normal text needs >= 4.5:1; text-subtle is reserved for large or
// non-essential text and needs >= 3:1. Reads values from src/styles/tokens.css.
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');
const tokens = Object.fromEntries(
  [...css.matchAll(/--color-([a-z-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]),
);

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}
export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// [foreground, background, minimum]
const PAIRS = [
  ['text', 'surface', 4.5],
  ['text', 'canvas', 4.5],
  ['text-muted', 'surface', 4.5],
  ['text-muted', 'canvas', 4.5],
  ['text-subtle', 'surface', 3],
  ['brand', 'surface', 4.5],
  ['brand-strong', 'surface', 4.5],
  ['brand', 'canvas', 4.5],
  ['on-brand', 'brand', 4.5],
  ['on-brand', 'brand-strong', 4.5],
  ['accent', 'surface', 3], // focus ring: non-text contrast (WCAG 1.4.11)
  ['status-won', 'status-won-bg', 4.5],
  ['status-lost', 'status-lost-bg', 4.5],
  ['status-pending', 'status-pending-bg', 4.5],
  ['status-void', 'status-void-bg', 4.5],
];

let failed = 0;
for (const [fg, bg, min] of PAIRS) {
  if (!tokens[fg] || !tokens[bg]) {
    console.error(`missing token: ${!tokens[fg] ? fg : bg}`);
    failed++;
    continue;
  }
  const ratio = contrast(tokens[fg], tokens[bg]);
  const ok = ratio >= min;
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${fg} on ${bg}: ${ratio.toFixed(2)}:1 (min ${min}:1)`);
}
if (failed) {
  console.error(`token contrast: ${failed} pair(s) fail`);
  process.exit(1);
}
console.log('token contrast: all pairs pass');
