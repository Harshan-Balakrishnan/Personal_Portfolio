import {sample,fit,loadEngine} from './lab-engine.js';
const $=id=>document.getElementById(id);
function node(tag,text,className){const el=document.createElement(tag);el.textContent=text;if(className)el.className=className;return el}
async function projects(){
  try{
    const res=await fetch('./content/projects.json');if(!res.ok)throw Error();
    const data=await res.json();if(!Array.isArray(data)||!data.length)throw Error();
    const elements=data.map(p=>{
      if(!['title','kind','question','description','url'].every(k=>typeof p[k]==='string'&&p[k].trim()))throw Error();
      const url=new URL(p.url);if(url.protocol!=='https:'||url.hostname!=='github.com')throw Error();
      const article=node('article','','project'),a=node('a','View source ↗');a.href=url.href;
      article.append(node('p',p.kind,'eyebrow'),node('h3',p.title),node('p',p.question,'question'),node('p',p.description),a);return article;
    });
    $('projects').replaceChildren(...elements);
  }catch{/* Keep the static featured project available. */}
}
function draw(points,result){
  const canvas=$('plot'),ctx=canvas.getContext('2d');if(!ctx)return;
  const w=canvas.width,h=canvas.height,pad=42;
  const xMax=30,yMin=Math.min(-5,...points.map(p=>p[1]),result.intercept),yMax=Math.max(50,...points.map(p=>p[1]),result.intercept+result.slope*xMax);
  const X=x=>pad+x/xMax*(w-2*pad),Y=y=>h-pad-(y-yMin)/(yMax-yMin)*(h-2*pad);
  ctx.fillStyle='#f5f0e6';ctx.fillRect(0,0,w,h);ctx.font='13px Arial';ctx.strokeStyle='#bcb3a4';ctx.fillStyle='#605c52';ctx.lineWidth=1;
  for(let i=0;i<=5;i++){const x=i*6;ctx.beginPath();ctx.moveTo(X(x),pad);ctx.lineTo(X(x),h-pad);ctx.stroke();ctx.fillText(String(x),X(x)-5,h-pad+19)}
  for(let i=0;i<=4;i++){const y=yMin+i*(yMax-yMin)/4;ctx.beginPath();ctx.moveTo(pad,Y(y));ctx.lineTo(w-pad,Y(y));ctx.stroke();ctx.fillText(y.toFixed(0),9,Y(y)+4)}
  ctx.lineWidth=3;ctx.strokeStyle='#454e3a';ctx.beginPath();ctx.moveTo(X(0),Y(result.intercept));ctx.lineTo(X(xMax),Y(result.intercept+result.slope*xMax));ctx.stroke();
  for(const [x,y] of points){ctx.fillStyle='#823b32';ctx.beginPath();ctx.arc(X(x),Y(y),5,0,2*Math.PI);ctx.fill()}
  ctx.fillStyle='#25251f';ctx.fillText('Synthetic observations · fitted line',pad,24);
}
async function lab(){
  const engine=await loadEngine();$('engine-status').textContent='Calculation engine: '+engine.name;
  const noise=$('noise'),outlier=$('outlier'),reset=$('reset');
  function update(){const points=sample(Number(noise.value),outlier.checked),result=fit(points,engine.slope);$('noise-value').value=noise.value;$('slope').textContent=result.slope.toFixed(3);$('r2').textContent=result.r2===null?'N/A':result.r2.toFixed(3);$('count').textContent=String(points.length);draw(points,result)}
  noise.disabled=outlier.disabled=reset.disabled=false;noise.addEventListener('input',update);outlier.addEventListener('change',update);reset.addEventListener('click',()=>{noise.value='30';outlier.checked=false;update()});update();
}
projects();lab();
