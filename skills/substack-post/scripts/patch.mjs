import fs from 'fs';
const doc = JSON.parse(fs.readFileSync('curdoc.json', 'utf8'));
const fixes = [
  [/^f\(S_T\) = f\(F\)\+f'\(F\)/, String.raw`\begin{aligned} f(S_T) &= f(F)+f'(F)(S_T-F)\\ &\quad+\int_0^F f''(K)(K-S_T)^+\,dK\\ &\quad+\int_F^\infty f''(K)(S_T-K)^+\,dK. \end{aligned}`],
  [/^\\boxed\{ \\text\{more fee-generating/, String.raw`\boxed{\begin{array}{c} \text{more fee-generating liquidity per dollar in range}\\ \Longleftrightarrow\\ \text{more concentrated gamma and range risk} \end{array}}`],
  [/^\\boxed\{ R_\{\\rm LP\} = /, String.raw`\boxed{\begin{aligned} R_{\rm LP} ={}& R_{\rm asset\ inventory} + R_{\rm swap\ fees} + R_{\rm incentives}\\ &- R_{\rm adverse\ selection} - R_{\rm operating\ costs} - R_{\rm failure\ losses}. \end{aligned}}`],
  [/^\\boxed\{ \\text\{Are the fees I receive/, String.raw`\boxed{\begin{array}{c} \text{Are the fees I receive large enough for the gamma,}\\ \text{variance, adverse-selection and operational risks I am selling?} \end{array}}`],
  [/^\\boxed\{ \\text\{Am I adequately compensated/, String.raw`\boxed{\begin{array}{c} \text{Am I adequately compensated for allowlist, issuer,}\\ \text{administrator and redemption/compliance risk?} \end{array}}`],
];
let n = 0;
doc.content.forEach(b => { if (b.type !== 'latex_block') return; for (const [re, rep] of fixes) if (re.test(b.attrs.persistentExpression)) { b.attrs.persistentExpression = rep; n++; } });
console.log('patched', n);
fs.writeFileSync('newdoc.json', JSON.stringify(doc));
