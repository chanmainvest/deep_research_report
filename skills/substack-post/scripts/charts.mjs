import fs from 'fs';
const charts = JSON.parse(fs.readFileSync('charts.json', 'utf8'));
const specs = charts.map(c => {
  const title = /title "(.*?)"/.exec(c)[1];
  const x = JSON.parse('[' + /x-axis \[(.*?)\]/.exec(c)[1] + ']').map(String);
  const ym = /y-axis "(.*?)" (-?[\d.]+) --> (-?[\d.]+)/.exec(c);
  const line = /line \[(.*?)\]/.exec(c), bar = /bar \[(.*?)\]/.exec(c);
  const arr = m => m[1].split(',').map(Number);
  return { title, x, ylabel: ym[1], min: +ym[2], max: +ym[3], line: line && arr(line), bar: bar && arr(bar) };
});
let h = `<!doctype html><meta charset=utf-8><style>body{margin:0;padding:16px;background:#fff;font-family:Segoe UI,Arial,sans-serif}.item{display:block;width:820px;height:440px;margin-bottom:24px;background:#fff}</style><body>`;
specs.forEach((s, i) => h += `<div class=item id=c${i}><canvas id=cv${i}></canvas></div>`);
h += `<script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js"></script><script>
const specs=${JSON.stringify(specs)};
Chart.defaults.animation=false;Chart.defaults.font.size=14;
specs.forEach((s,i)=>{const ds=[];
 if(s.bar)ds.push({type:'bar',order:2,label:'Flat-hazard CDS model, 10% recovery',data:s.bar,backgroundColor:'#9db8d9'});
 if(s.line)ds.push({type:'line',order:1,label:s.bar?'Put-implied wipeout ceiling (schematic)':s.ylabel,data:s.line,borderColor:'#c0392b',backgroundColor:'#c0392b',borderWidth:3,pointRadius:5,tension:0.2});
 new Chart(document.getElementById('cv'+i),{data:{labels:s.x,datasets:ds},options:{responsive:true,maintainAspectRatio:false,
  plugins:{title:{display:true,text:s.title,font:{size:18}},legend:{display:ds.length>1||!!s.bar}},
  scales:{y:{min:s.min,max:s.max,title:{display:true,text:s.ylabel}}}}});});
document.body.dataset.ready=1</script>`;
fs.writeFileSync('charts.html', h);
