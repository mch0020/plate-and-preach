// Calendar (period, fertile, calories, poop) + habit streaks
(function(){
const S=()=>window.SSA,D=k=>new Date(k+'T12:00'),add=(k,n)=>{const d=D(k);d.setDate(d.getDate()+n);return S().key(d)},DAY=864e5,diff=(a,b)=>Math.round((D(b)-D(a))/DAY);
const md=k=>D(k).toLocaleDateString([],{month:'short',day:'numeric'});
let M=null,SEL=null;
function H(k){return ((S().days[k]||{}).h)||{}}
function has(k){const d=S().days[k];return d&&(d.items||[]).length}
function cycle(){const days=S().days,K=Object.keys(days).filter(k=>/^\d{4}-\d\d-\d\d$/.test(k)).sort();const starts=K.filter(k=>H(k).period==='start');const per=new Map(),lens=[];
starts.forEach((s,i)=>{let c=s,n=1;per.set(c,1);const lim=starts[i+1]||'9999';for(let j=1;j<12;j++){const nx=add(s,j);if(nx>=lim)break;const p=H(nx).period;if(p==='on'||p==='end'){n=j+1;per.set(nx,n);if(p==='end')break}else if(H(c).period==='end')break;else if(!p&&j>=1&&!K.some(x=>x>nx&&x<lim&&H(x).period==='end'&&diff(nx,x)<8))break;c=nx}lens.push(n)});
const gaps=[];for(let i=1;i<starts.length;i++){const g=diff(starts[i-1],starts[i]);if(g>=21&&g<=40)gaps.push(g)}
const cyc=gaps.length?Math.round(gaps.reduce((a,b)=>a+b,0)/gaps.length):28,plen=lens.filter(x=>x>=3).length?Math.round(lens.filter(x=>x>=3).reduce((a,b)=>a+b,0)/lens.filter(x=>x>=3).length):6;
const pred=new Map(),fert=new Set(),ovu=new Set(),allS=starts.slice();const last=starts[starts.length-1];
if(last){let s=last;for(let i=0;i<4;i++){s=add(s,cyc);allS.push(s);for(let j=0;j<plen;j++)pred.set(add(s,j),j+1)}}
allS.forEach(s=>{const o=add(s,-14);ovu.add(o);for(let j=-5;j<=1;j++)if(j)fert.add(add(o,j))});
return {starts,per,pred,fert,ovu,cyc,plen,guess:!gaps.length,next:last?add(last,cyc):null}}
function calOf(k){const d=S().days[k];if(!has(k)||S().isSpecialDay(k))return null;return S().dayCal(d)}
function sweetOf(k){const d=S().days[k];if(!has(k))return null;return Math.round(S().tot(d).S*S().KC.S)}
const HAB=[
 ['Poop',k=>{const b=H(k).bm;return b==null?null:b!=='0'}],
 ['10k steps',k=>{const v=H(k).steps;return v==null?null:v==='y'}],
 ['7h+ sleep',k=>{const v=H(k).sleep;return v==null?null:['7','8'].includes(v)}],
 ['On plan',k=>{const c=calOf(k);return c==null?null:c<=1755}],
 ['Sweets ≤ 200',k=>{const c=sweetOf(k);return c==null?null:c<=200}],
];
function streaks(fn,tk){let cur=0,best=0,bs=null,be=null,run=0,rs=null;const K=Object.keys(S().days).filter(k=>/^\d{4}-\d\d-\d\d$/.test(k)&&k<=tk).sort();if(!K.length)return {cur:0,best:0};let k=K[0];while(k<=tk){const v=fn(k);if(v){if(!run)rs=k;run++;if(run>best){best=run;bs=rs;be=k}}else if(v===false||k<tk){run=0}k=add(k,1)}
cur=0;k=tk;if(fn(k)!==true)k=add(k,-1);while(fn(k)===true){cur++;k=add(k,-1)}return {cur,best,bs,be}}
function draw(){const box=document.getElementById('cal');if(!box||!S())return;const tk=S().key(S().today());if(!M){const c=S().cur;M=new Date(c.getFullYear(),c.getMonth(),1,12)}
const C=cycle(),y=M.getFullYear(),m=M.getMonth(),first=new Date(y,m,1,12),nd=new Date(y,m+1,0).getDate(),off=first.getDay();let cells='';
for(let i=0;i<off;i++)cells+='<div class="cd e"></div>';
for(let d=1;d<=nd;d++){const k=S().key(new Date(y,m,d,12)),pn=C.per.get(k),pp=!pn&&k>tk?C.pred.get(k):null,cal=calOf(k),h=H(k),out=S().isSpecialDay(k)&&has(k);
cells+=`<button class="cd${k===tk?' td':''}${k===SEL?' sel':''}" data-cd="${k}">${pn?`<i class="pb">${pn}</i>`:pp?`<i class="pb pd">${pp}</i>`:''}${C.ovu.has(k)&&!pn?'<i class="ov">✿</i>':C.fert.has(k)&&!pn?'<i class="fe"></i>':''}<b>${d}</b><span class="mk">${cal!=null?`<i class="dc ${cal<=1755?'ok':'ov2'}"></i>`:out?'<i class="dc out"></i>':''}${h.bm&&h.bm!=='0'?'<i class="dp"></i>':''}${(h.crave||[]).some(x=>x!=='none')?'<i class="dcr"></i>':''}</span></button>`}
const info=C.starts.length?`Cycle ~${C.cyc} days${C.guess?' (a guess: log each period start and end so it can learn your cycle)':''} · period ~${C.plen} days · next period ~${md(C.next)} · ovulation ~${md(add(C.next,-14))}`:'Tap “Started today” under Period to start tracking your cycle.';
let det='';if(SEL){const h=H(SEL),c=calOf(SEL),sw=sweetOf(SEL),L=[];const SL={4:'under 5h',5:'5–6h',6:'6–7h',7:'7–8h',8:'8h+'};
if(c!=null)L.push(`<b>${c.toLocaleString()}</b> cal${sw?` · ${sw} sweet cal`:''}`);else if(has(SEL))L.push('Eating-out day');
if(C.per.get(SEL))L.push('Period day '+C.per.get(SEL));else if(C.pred.get(SEL)&&SEL>tk)L.push('Predicted period');else if(C.ovu.has(SEL))L.push('Predicted ovulation');else if(C.fert.has(SEL))L.push('Predicted fertile window');
if(h.sleep)L.push('Sleep '+SL[h.sleep]);if(h.steps)L.push(h.steps==='y'?'10k+ steps':'Under 10k steps');
if((h.mood||[]).length){const MO=[...document.querySelectorAll('button[data-h=mood]')].reduce((a,b)=>(a[b.dataset.v]=b.textContent,a),{});L.push('Mood: '+h.mood.map(x=>MO[x]||x).join(', '))}
if((h.crave||[]).length)L.push('Cravings: '+h.crave.join(' + ')+(h.craveLv==='2'?' (strong)':h.craveLv==='1'?' (light)':''));
if(h.bm)L.push(h.bm==='0'?'No poop':'Poop'+(h.bme?' ('+h.bme+')':''));
det=`<div class="cdet"><div><b>${D(SEL).toLocaleDateString([],{weekday:'short',month:'short',day:'numeric'})}</b><button class="cgo" data-cgo="${SEL}">Open day</button></div>${L.length?L.map(x=>`<p>${x}</p>`).join(''):'<p>Nothing logged.</p>'}</div>`}
const wk=['S','M','T','W','T','F','S'];
box.innerHTML=`<div class="cnav"><button data-cm="-1" aria-label="Previous month">‹</button><b>${M.toLocaleDateString([],{month:'long',year:'numeric'})}</b><button data-cm="1" aria-label="Next month">›</button></div><div class="cgrid">${wk.map(w=>`<div class="cw">${w}</div>`).join('')}${cells}</div><div class="clg"><span><i class="pb"></i>Period</span><span><i class="pb pd"></i>Predicted</span><span><i class="fe"></i>Fertile</span><span>✿ Ovulation</span><span><i class="dc ok"></i>On plan</span><span><i class="dc ov2"></i>Over</span><span><i class="dp"></i>Poop</span><span><i class="dcr"></i>Craving</span></div><p class="cinfo">${info}</p>${det}`;
// streaks
const s7=[];for(let i=6;i>=0;i--)s7.push(add(tk,-i));
const st=document.getElementById('strk');if(st)st.innerHTML=`<table class="stab"><tr><th></th>${s7.map(k=>`<th>${'SMTWTFS'[D(k).getDay()]}</th>`).join('')}<th>streak</th></tr>${HAB.map(([n,fn])=>{const r=streaks(fn,tk);let wk8='';const ws=[];for(let w=7;w>=0;w--){let c=0,kn=0;for(let j=0;j<7;j++){const kk=add(tk,-(w*7+j));const v=fn(kk);if(v!=null)kn++;if(v)c++}ws.push([c,kn])}
return `<tr><td>${n}</td>${s7.map(k=>{const v=fn(k);return `<td><i class="sb ${v===true?'y':v===false?'n':'u'}"></i></td>`}).join('')}<td class="sn">${r.cur?`<b>${r.cur}</b> now`:'–'}<small>best ${r.best}${r.best>1&&r.bs?` · ${md(r.bs)}–${md(r.be)}`:''}</small></td></tr><tr class="sw"><td colspan="9"><span class="w8">${ws.map(([c,kn])=>`<i style="height:${Math.max(2,c/7*22)}px" class="${kn?'':'nd'}" title="${c}/7"></i>`).join('')}</span><small>last 8 weeks</small></td></tr>`}).join('')}</table>`}
let t=null;const sched=()=>{clearTimeout(t);t=setTimeout(()=>{try{draw()}catch(e){console.error(e)}},60)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-cm],[data-cd],[data-cgo]');if(!b)return;if(b.dataset.cm){M=new Date(M.getFullYear(),M.getMonth()+ +b.dataset.cm,1,12);draw()}else if(b.dataset.cd){SEL=SEL===b.dataset.cd?null:b.dataset.cd;draw()}else if(b.dataset.cgo){const k=b.dataset.cgo;SEL=null;S().goDay(k)}});
const go=()=>{const hb=document.getElementById('hab');if(!hb||!S()){setTimeout(go,200);return}new MutationObserver(sched).observe(hb,{childList:true,subtree:true,attributes:true});sched()};go();
})();
