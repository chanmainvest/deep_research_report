import fs from 'fs';
const draft = JSON.parse(JSON.parse(fs.readFileSync('draft_backup_raw.txt', 'utf8')));
const top = JSON.parse(draft.draft_body).content;
const txt = n => n.type === 'text' ? n.text : (n.content || []).map(txt).join('');
const rid = () => Array.from({ length: 10 }, () => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random() * 26)]).join('');
const P = content => ({ type: 'paragraph', attrs: { textAlign: null }, content });
const blockEq = expr => ({ type: 'latex_block', attrs: { persistentExpression: expr, id: rid() } });
const inlEq = expr => ({ type: 'inline_latex', attrs: { persistentExpression: expr, id: rid() } });

// ---------- TeX repair ----------
function fixTex(s, idx) {
  s = s.replace(/\s+/g, ' ').trim();
  s = s.replace(/’‘/g, "''").replace(/[’‘]/g, "'");
  s = s.replace(/\\underbrace\{([^{}]*)\}\{/g, '\\underbrace{$1}_{');       // _ eaten as emphasis
  s = s.replace(/(?<!\\)%/g, '\\%');                                           // \% lost its backslash
  s = s.replace(/(?<!\\)\$/g, '\\$');
  s = s.replace(/(\d),(?=\d{3}(?!\d))/g, '$1{,}');                              // 1,000 -> 1{,}000
  s = s.replace(/(\S),(?=d[tWSKxyP]\b)/g, '$1\\,');                            // \,dt lost backslash
  s = s.replace(/([0-9A-Za-z)}]),(?=\\frac)/g, '$1\\,');                        // 365\,\frac{..}
  if (/\\begin\{aligned\}/.test(s)) s = s.replace(/\\ &/g, '\\\\ &');
  if (/\\begin\{cases\}/.test(s)) s = s.replace(/\\\[6pt\]/g, '\\\\[6pt]');
  if (/\\begin\{array\}/.test(s)) s = s.replace(/\\ /g, '\\\\ ');
  return s;
}

// ---------- inline math detection ----------
function isMath(c, before) {
  c = c.trim();
  if (!c) return false;
  if (/[A-Za-z]$/.test(before)) return false;                                   // price(s), bond(s)
  if (/\\[A-Za-z]/.test(c)) return true;
  if (/[_^]/.test(c)) return true;
  if (/^[A-Za-z]$/.test(c)) return true;
  if (/^[A-Za-z]\w*\s*(=|<|>|≤|≥)\s*[\w.\/\\-]+$/.test(c)) return true;
  if (/^[A-Za-z]\([A-Za-z0-9_\\{}^+\-*\/ ]*\)$/.test(c)) return true;
  return false;
}
const seen = { math: new Set(), skipped: new Set() };
function splitInline(s, marks) {
  const out = []; let last = 0, i = 0;
  const push = (t) => { if (t) out.push(marks && marks.length ? { type: 'text', marks, text: t } : { type: 'text', text: t }); };
  while (i < s.length) {
    if (s[i] === '(') {
      let d = 0, j = i;
      for (; j < s.length; j++) { if (s[j] === '(') d++; else if (s[j] === ')') { d--; if (d === 0) break; } }
      if (j < s.length) {
        const c = s.slice(i + 1, j);
        if (isMath(c, s.slice(Math.max(0, i - 1), i))) { push(s.slice(last, i)); out.push(inlEq(fixTex(c))); seen.math.add(c); last = j + 1; i = j + 1; continue; }
        if (c.length <= 28) seen.skipped.add(c);
      }
    }
    i++;
  }
  push(s.slice(last));
  return out;
}
const mapInline = n => {
  if (n.type === 'text') return splitInline(n.text, n.marks);
  if (n.content) return [{ ...n, content: n.content.flatMap(mapInline) }];
  return [n];
};

// ---------- flattened tables (cells recovered by hand) ----------
const tables = [
  { match: /^ScenarioActive liquidity/, head: ['Scenario', 'Active liquidity', 'Daily volume', 'LP fee', 'Simple fee APR'],
    rows: [['Lower turnover', '$10m', '$5m', '0.05%', '9.13%'], ['High turnover', '$5m', '$10m', '0.05%', '36.50%'], ['Scarce LP capital', '$2m', '$10m', '0.05%', '91.25%'], ['High-fee arithmetic example', '$2m', '$10m', '0.30%', '547.50%']] },
  { match: /^Options conceptAMM-LP analogue/, head: ['Options concept', 'AMM-LP analogue'],
    rows: [['Delta', 'Quantity of risky token held'], ['Gamma', 'Curvature of LP value with respect to price'], ['Short gamma', 'AMM continuously reduces exposure as price rises and increases it as price falls'], ['Option premium', 'Rough economic analogue: swap-fee income'], ['Realized variance', 'Driver of negative-convexity/LVR cost'], ['Strike region', 'v3 liquidity range'], ['Out-of-the-money/inactive region analogy', 'v3 position outside its fee-earning range'], ['Option strip', 'Static replication of concave LP payoff'], ['Rehedging loss', 'Arbitrage/LVR component of AMM rebalancing']] },
  { match: /^Price ratio \(r=S\/S_0\)/, head: ['Price ratio r = S/S₀', 'HODL value', 'LP value', 'HODL return', 'LP return', 'Impermanent loss'],
    rows: [['0.25', '$62.50', '$50.00', '−37.50%', '−50.00%', '−20.00%'], ['0.50', '$75.00', '$70.71', '−25.00%', '−29.29%', '−5.72%'], ['0.75', '$87.50', '$86.60', '−12.50%', '−13.40%', '−1.03%'], ['1.00', '$100.00', '$100.00', '0.00%', '0.00%', '0.00%'], ['1.25', '$112.50', '$111.80', '+12.50%', '+11.80%', '−0.62%'], ['2.00', '$150.00', '$141.42', '+50.00%', '+41.42%', '−5.72%'], ['4.00', '$250.00', '$200.00', '+150.00%', '+100.00%', '−20.00%'], ['9.00', '$500.00', '$300.00', '+400.00%', '+200.00%', '−40.00%']], boldLast: true },
  { match: /^ScenarioLiquidityDaily volume/, head: ['Scenario', 'Liquidity', 'Daily volume', 'Fee', 'Fee APR', 'Terminal r', 'Endpoint IL', 'Stylized excess vs HODL'],
    rows: [['Lower turnover', '$10m', '$5m', '0.05%', '9.13%', '1.25', '−0.62%', '+8.51%'], ['High turnover', '$5m', '$10m', '0.05%', '36.50%', '2.0', '−5.72%', '+30.78%'], ['Scarce LP capital', '$2m', '$10m', '0.05%', '91.25%', '4.0', '−20.00%', '+71.25%'], ['High-fee arithmetic case', '$2m', '$10m', '0.30%', '547.50%', '4.0', '−20.00%', '+527.50%']], boldLast: true },
];
fs.writeFileSync('tables.json', JSON.stringify(tables));

// ---------- main pass ----------
const out = []; const eqLog = []; let tblN = 0;
for (let i = 0; i < top.length; i++) {
  const n = top[i]; const t = txt(n).trim();
  if (['paragraph', 'heading'].includes(n.type) && /^\[(\s|$)/.test(t)) {
    const parts = [n]; let k = i;
    while (!/ \]$/.test(txt(parts[parts.length - 1]).trim()) && k + 1 < top.length) { k++; parts.push(top[k]); }
    let s = '';
    parts.forEach((p, j) => { s += txt(p).trim(); if (j < parts.length - 1) s += p.type === 'heading' ? (p.attrs.level === 1 ? ' = ' : ' - ') : ' '; });
    s = s.replace(/^\[\s*/, '').replace(/\s*\]$/, '');
    const e = fixTex(s);
    eqLog.push([i, parts.length, e]);
    out.push(blockEq(e));
    i = k; continue;
  }
  const tb = tables.findIndex(x => n.type === 'paragraph' && x.match.test(t));
  if (tb >= 0) { out.push(P([{ type: 'text', text: `@@IMGt${tb}@@` }])); tblN++; continue; }
  if (n.type === 'heading' && n.attrs.level === 1) { console.log('UNEXPECTED H1 kept', i, t.slice(0, 60)); }
  if (['code_block', 'blockquote'].includes(n.type) && !t) { console.log('dropping empty', n.type, i); continue; }
  out.push(mapInline(n)[0]);
}
const newDoc = { ...JSON.parse(draft.draft_body), content: out };
fs.writeFileSync('newdoc.json', JSON.stringify(newDoc));
fs.writeFileSync('eqlog.txt', eqLog.map(([i, p, e]) => `${i}\t${p}\t${e}`).join('\n'));
console.log('top before', top.length, 'after', out.length, 'blocks eq', eqLog.length, 'table tokens', tblN, 'multi-part eqs', eqLog.filter(e => e[1] > 1).length);
console.log('inline math groups', seen.math.size);
fs.writeFileSync('inline_math.txt', [...seen.math].join('\n'));
fs.writeFileSync('inline_skipped.txt', [...seen.skipped].join('\n'));
// brace balance over every equation (block and inline)
const bal = e => { let d = 0; for (const ch of e.replace(/\\[{}]/g, '')) { if (ch === '{') d++; if (ch === '}') d--; if (d < 0) return false; } return d === 0; };
const allEq = []; (function w(x) { if (x.type === 'latex_block' || x.type === 'inline_latex') allEq.push(x.attrs.persistentExpression); (x.content || []).forEach(w); })({ type: 'doc', content: out });
console.log('equations total', allEq.length, 'unbalanced', allEq.filter(e => !bal(e)).length, allEq.filter(e => !bal(e)).slice(0, 5));
console.log('check ,d:', allEq.filter(e => /[^\\\s],d[A-Za-z]/.test(e)));
// leftovers
const leftovers = []; (function w(x, p) { if (x.type === 'text' && /\\[A-Za-z]/.test(x.text)) leftovers.push(x.text.slice(0, 140)); (x.content || []).forEach(c => w(c)); })({ type: 'doc', content: out });
console.log('text nodes still containing backslash-commands', leftovers.length); leftovers.slice(0, 12).forEach(l => console.log('  ', l));
const stray = []; (function w(x) { if (x.type === 'text' && /@@|\[ |\bboxed\b/.test(x.text) && !/@@IMG/.test(x.text)) stray.push(x.text.slice(0, 100)); (x.content || []).forEach(w); })({ type: 'doc', content: out });
console.log('stray', stray.length, stray.slice(0, 5));
