import fs from 'fs';
const tables = JSON.parse(fs.readFileSync('tables.json', 'utf8'));
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const num = v => /^[−+$\d.%\-]+$/.test(v) && /\d/.test(v);
let h = `<!doctype html><meta charset=utf-8><style>
body{margin:0;padding:16px;background:#fff;font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;font-size:15px;color:#1a1a1a}
.item{display:inline-block;margin:0 0 24px 0;background:#fff;padding:8px}
table{border-collapse:collapse}th,td{border:1px solid #d0d5dc;padding:7px 12px;vertical-align:top}th{background:#eef1f5;text-align:left}
td.n,th.n{text-align:right}td.b{font-weight:700}</style><body>`;
tables.forEach((t, i) => {
  const isNumCol = c => t.rows.every(r => num(r[c]));
  h += `<div class=item id=t${i}><table><thead><tr>` + t.head.map((x, c) => `<th class="${isNumCol(c) ? 'n' : ''}">${esc(x)}</th>`).join('') + '</tr></thead><tbody>';
  t.rows.forEach(r => { h += '<tr>' + r.map((x, c) => `<td class="${isNumCol(c) ? 'n' : ''} ${t.boldLast && c === r.length - 1 ? 'b' : ''}">${esc(x)}</td>`).join('') + '</tr>'; });
  h += '</tbody></table></div><br>';
});
fs.writeFileSync('tables.html', h);
console.log('ok', tables.length);
