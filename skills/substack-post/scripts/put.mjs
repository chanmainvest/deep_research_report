import fs from 'fs';
import { execFileSync } from 'child_process';
const CLI = 'C:/Users/hevan/AppData/Roaming/npm/node_modules/@playwright/cli/playwright-cli.js';
const pw = (...a) => execFileSync('node', [CLI, ...a], { encoding: 'utf8', timeout: 90000, env: { ...process.env, MSYS_NO_PATHCONV: '1' } });
const POST = 218872768;
const body = fs.readFileSync('newdoc.json', 'utf8');
pw('goto', 'https://hevangel.substack.com/publish/home');
pw('eval', `()=>{window.__c='';return 'reset'}`);
const N = 9000;
for (let i = 0; i < body.length; i += N) {
  const r = pw('eval', `()=>{window.__c+=${JSON.stringify(body.slice(i, i + N))};return window.__c.length}`);
  process.stdout.write(r.split('\n')[1] + ' ');
}
console.log('\nexpected', body.length);
const res = pw('eval', `async()=>{if(window.__c.length!==${body.length})return 'LENGTH MISMATCH';JSON.parse(window.__c);const r=await fetch('/api/v1/drafts/${POST}',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({draft_body:window.__c})});return r.status+' '+(await r.text()).slice(0,80)}`);
console.log(res.split('\n').slice(0, 2).join(' '));
