import fs from 'fs';
import { marked } from 'marked';
const src = 'b:/chanmainvest/deep_research_report/investing/CoreWeave (CRWV) Options and Credit - Deep-Research Relative-Value Report.md';
let md = fs.readFileSync(src, 'utf8').split('\r\n').join('\n');
// strip ChatGPT citation tokens
md = md.replace(/\ue200cite(?:\ue202[^\ue201\ue202]*)+\ue201/g, '').replace(/ +(?=[.,;])/g, '');
// mermaid blocks -> placeholders
let n = 0;
const charts = [];
md = md.replace(/```mermaid\n([\s\S]*?)```/g, (_, code) => { charts.push(code); return `\n\n[[CHART${n++}]]\n\n`; });
// display math \[ ... \] and inline \( ... \)
const eqs = [];
md = md.replace(/\\\[\s*([\s\S]*?)\s*\\\]/g, (_, t) => { eqs.push(t.replace(/\s*\n\s*/g, ' ')); return `\n\n[[DEQ${eqs.length - 1}]]\n\n`; });
md = md.replace(/\\\((.*?)\\\)/g, (_, t) => { eqs.push(t); return `[[IEQ${eqs.length - 1}]]`; });
let html = marked.parse(md, { gfm: true });
html = html.replace(/^<h1>.*?<\/h1>\n/, '');
const out = process.argv[2];
fs.writeFileSync(out + '/article.html', html);
fs.writeFileSync(out + '/eqs.json', JSON.stringify(eqs, null, 1));
fs.writeFileSync(out + '/charts.json', JSON.stringify(charts, null, 1));
console.log('chars', html.length, 'eqs', eqs.length, 'charts', charts.length, 'cite left', /cite|\ue200/.test(html));

// ---- stage 2: tables -> placeholders, inline eq -> unicode, render page
const inl = { 9: 'λ ≈ s/(1−R)', 10: 's = 11% = 1,100', 11: 'S_T = 0', 12: 'K', 13: '(1−R)N' };
html = fs.readFileSync(out + '/article.html', 'utf8');
const tables = [];
html = html.replace(/<table>[\s\S]*?<\/table>/g, t => { tables.push(t); return `<p>[[TBL${tables.length - 1}]]</p>`; });
html = html.replace(/\[\[IEQ(\d+)\]\]/g, (_, i) => `<em>${inl[i].replace(/</g, '&lt;')}</em>`);
fs.writeFileSync(out + '/article2.html', html);
const css = `body{margin:0;padding:16px;background:#fff;font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;font-size:15px;color:#1a1a1a}
.item{display:inline-block;margin:0 0 24px 0;background:#fff;padding:8px}
table{border-collapse:collapse}th,td{border:1px solid #d0d5dc;padding:7px 12px;vertical-align:top}th{background:#eef1f5;text-align:left}
.mermaid{background:#fff;padding:8px;display:inline-block}`;
let r = `<!doctype html><meta charset=utf-8><style>${css}</style><body>`;
tables.forEach((t, i) => { r += `<div class=item id=t${i}>${t.replace(/<th align="(right|left|center)">/g, '<th style="text-align:$1">').replace(/<td align="(right|left|center)">/g, '<td style="text-align:$1">')}</div><br>`; });
charts.forEach((c, i) => { r += `<div class=item id=c${i}><pre class=mermaid>${c}</pre></div><br>`; });
r += `<script type=module>import m from 'https://cdn.jsdelivr.net/npm/mermaid@11.4.0/dist/mermaid.esm.min.mjs';m.initialize({startOnLoad:false,theme:'default'});await m.run();document.body.dataset.ready=1</script>`;
fs.writeFileSync(out + '/render.html', r);
console.log('tables', tables.length);
