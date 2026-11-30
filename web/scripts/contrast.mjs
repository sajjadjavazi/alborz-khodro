// Stage 06: WCAG contrast for the token pairs that carry text. `npm run contrast`.
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = (h) => { const [r, g, b] = hex(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const bg = { 'navy-950': '#0a0b2e', 'navy-900': '#12133f', 'navy-800': '#1f1d5e' };
// [name, fg, bg, min ratio]  (3 = large text / UI parts, 4.5 = normal text)
const pairs = [
  ['white on navy-950', '#ffffff', bg['navy-950'], 4.5], ['white on navy-900', '#ffffff', bg['navy-900'], 4.5], ['white on navy-800', '#ffffff', bg['navy-800'], 4.5],
  ['steel-300 on navy-950', '#a9adc8', bg['navy-950'], 4.5], ['steel-300 on navy-900', '#a9adc8', bg['navy-900'], 4.5], ['steel-300 on navy-800', '#a9adc8', bg['navy-800'], 4.5],
  ['red-400 on navy-950', '#ff5a63', bg['navy-950'], 4.5], ['red-400 on navy-900', '#ff5a63', bg['navy-900'], 4.5], ['red-400 on navy-800', '#ff5a63', bg['navy-800'], 4.5],
  ['white on red-600 (buttons)', '#ffffff', '#e3121e', 4.5], ['white on red-700', '#ffffff', '#c40f1a', 4.5],
  ['red-500 on navy-950 (large numerals)', '#f0323c', bg['navy-950'], 3], ['red-600 on navy-950 (icons)', '#e3121e', bg['navy-950'], 3],
];
let fail = 0;
for (const [n, f, b, min] of pairs) { const r = ratio(f, b); const ok = r >= min; if (!ok) fail++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${r.toFixed(2).padStart(5)}  (min ${min})  ${n}`); }
process.exit(fail ? 1 : 0);
