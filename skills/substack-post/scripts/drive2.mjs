import fs from 'fs';
import { execFileSync } from 'child_process';
const CLI = 'C:/Users/hevan/AppData/Roaming/npm/node_modules/@playwright/cli/playwright-cli.js';
const SP = 'C:/Users/hevan/AppData/Local/Temp/claude/b--chanmainvest/9e4a2913-0aa0-44f7-bd90-a46c74754c5f/scratchpad'.replace('a46c74754c5f', 'a46c74754c5f');
export const pw = (...a) => execFileSync('node', [CLI, ...a], { encoding: 'utf8', timeout: 90000, env: { ...process.env, MSYS_NO_PATHCONV: '1' } });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const pasteJs = h => `()=>{const ed=document.querySelector('.ProseMirror');const dt=new DataTransfer();dt.setData('text/html',${JSON.stringify(h)});dt.setData('text/plain','x');ed.dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true}));return 'pasted'}`;
pw('click', "getByRole('textbox',{name:'Start writing...'})");
pw('press', 'Control+a'); pw('press', 'Delete');
const segs = JSON.parse(fs.readFileSync(process.cwd() + '/segments.json', 'utf8'));
for (const [i, s] of segs.entries()) {
  pw('press', 'Control+End'); pw('press', 'Enter');
  pw('eval', pasteJs(s.h));
  await sleep(1500);
  console.log('seg', i);
}
