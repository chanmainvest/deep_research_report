import fs from 'fs';
import { execFileSync } from 'child_process';
const CLI = 'C:/Users/hevan/AppData/Roaming/npm/node_modules/@playwright/cli/playwright-cli.js';
const pw = (...a) => execFileSync('node', [CLI, ...a], { encoding: 'utf8', timeout: 90000, env: { ...process.env, MSYS_NO_PATHCONV: '1' } });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const SPW = process.cwd().replace(/\//g, '\\');
const eqs = JSON.parse(fs.readFileSync('eqs.json', 'utf8'));
const selJs = tok => `()=>{const ed=document.querySelector('.ProseMirror');const p=[...ed.querySelectorAll('p')].find(p=>p.textContent.trim()==='${tok}');if(!p)return 'missing';ed.focus();const r=document.createRange();r.selectNodeContents(p);const s=getSelection();s.removeAllRanges();s.addRange(r);p.scrollIntoView({block:'center'});return 'sel'}`;
const select = tok => { const r = pw('eval', selJs(tok)); if (!r.includes('"sel"')) return false; pw('press', 'Backspace'); return true; };

for (let i = 1; i < 9; i++) {
  if (!select(`@@DEQ${i}@@`)) { console.log('missing', i); continue; }
  pw('click', "getByRole('button',{name:'More'})");
  pw('click', "getByRole('menuitem',{name:/LaTeX/})");
  await sleep(800);
  pw('click', "getByText('Edit & enter LaTeX expressions here')");
  await sleep(800);
  pw('click', "getByRole('dialog').getByRole('textbox')");
  pw('type', eqs[i]);
  await sleep(800);
  pw('click', "getByRole('dialog').getByRole('button',{name:'Save'})");
  await sleep(1500);
  console.log('eq', i, 'done');
}
const imgs = [...Array(8).keys()].map(n => `t${n}`).concat([...Array(4).keys()].map(n => `c${n}`));
for (const k of imgs) {
  if (!select(`@@IMG${k}@@`)) { console.log('missing', k); continue; }
  pw('click', "getByRole('button',{name:'Insert image'})");
  pw('click', "getByRole('menuitem',{name:'Image',exact:true})");
  pw('upload', SPW + '\\img\\' + k + '.png');
  await sleep(6000);
  console.log('img', k, 'done');
}
