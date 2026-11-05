import fs from 'fs';
let h = fs.readFileSync('article2.html', 'utf8');
h = h.replace(/<p>\[\[(TBL|CHART)(\d+)\]\]<\/p>/g, (_, k, n) => `<p>@@IMG${k === 'TBL' ? 't' : 'c'}${n}@@</p>`)
     .replace(/<p>\[\[DEQ(\d+)\]\]<\/p>/g, '<p>@@DEQ$1@@</p>');
// chunk at top-level block boundaries, ~9k chars
const blocks = h.split(/\n(?=<(?:p|h2|h3|ul|ol|blockquote)[ >])/);
const segs = []; let cur = '';
for (const b of blocks) { if ((cur + b).length > 9000 && cur) { segs.push({ h: cur }); cur = ''; } cur += b + '\n'; }
if (cur) segs.push({ h: cur });
fs.writeFileSync('segments.json', JSON.stringify(segs));
console.log(segs.length, segs.map(s => s.h.length).join(','), (h.match(/@@/g) || []).length / 2);
