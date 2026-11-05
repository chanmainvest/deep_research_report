import { execFileSync } from 'child_process';
const CLI = 'C:/Users/hevan/AppData/Roaming/npm/node_modules/@playwright/cli/playwright-cli.js';
const pw = (...a) => execFileSync('node', [CLI, ...a], { encoding: 'utf8', timeout: 90000, env: { ...process.env, MSYS_NO_PATHCONV: '1' } });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const SPW = process.cwd().replace(/\//g, '\\');
const selJs = tok => `()=>{const ed=document.querySelector('.ProseMirror');const p=[...ed.querySelectorAll('p')].find(p=>p.textContent.trim()==='${tok}');if(!p)return 'missing';ed.focus();const r=document.createRange();r.selectNodeContents(p);const s=getSelection();s.removeAllRanges();s.addRange(r);p.scrollIntoView({block:'center'});return 'sel'}`;
for (let i = 0; i < 4; i++) {
  const r = pw('eval', selJs(`@@IMGt${i}@@`));
  if (!r.includes('"sel"')) { console.log('missing', i); continue; }
  pw('press', 'Backspace');
  pw('click', "getByRole('button',{name:'Insert image'})");
  pw('click', "getByRole('menuitem',{name:'Image',exact:true})");
  pw('upload', SPW + '\\img2\\t' + i + '.png');
  await sleep(6000);
  console.log('img', i, 'done');
}
