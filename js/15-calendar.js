// Two tabs (Today / Calendar). One calendar; each topic toggles on or off and has one card.
(function(){
const S=()=>window.SSA,D=k=>new Date(k+'T12:00'),add=(k,n)=>{const d=D(k);d.setDate(d.getDate()+n);return S().key(d)},diff=(a,b)=>Math.round((D(b)-D(a))/864e5);
const md=k=>D(k).toLocaleDateString([],{month:'short',day:'numeric'}),n0=x=>Math.round(x).toLocaleString(),$=id=>document.getElementById(id);
const OVER=1790,ISO=/^\d{4}-\d\d-\d\d$/;
const TOP=[['food','Food'],['sleep','Sleep'],['crave','Cravings'],['period','Period'],['poop','Poop'],['mood','Mood'],['move','Exercise']];
// calendar seals: each one is a plain yes/no fact about the day
const MARKS=[['sleep','Under 7h sleep','sleep'],['period','Period','period'],['mood','Moody','mood'],['move','10k steps','move'],['food','Ate over','food'],['crave','Craving','crave'],['poop','Pooped','poop'],['work','Worked out','move']];
const LOW={moody:'moody',anxious:'anxious',down:'down',foggy:'foggy'};
const seal=(t,c='seal')=>`<img class="${c}" src="icons/s/${t}.svg" alt="">`;
let M=null,SEL=null,OPEN=null,ON;
try{ON=new Set(JSON.parse(localStorage.getItem('cal-on2'))||['sleep','period','mood','move'])}catch(_){ON=new Set(['sleep','period','mood','move'])}
const H=k=>((S().days[k]||{}).h)||{},has=k=>((S().days[k]||{}).items||[]).length>0;
const cal=k=>has(k)&&!S().isSpecialDay(k)?S().dayCal(S().days[k]):null,sweet=k=>has(k)?Math.round(S().tot(S().days[k]).S*S().KC.S):0;
const crv=k=>(H(k).crave||[]).filter(x=>x!=='none');
const SL={4:'<5',5:'5–6',6:'6–7',7:'7–8',8:'8+'};
const moods=()=>[...document.querySelectorAll('button[data-h=mood]')].reduce((a,b)=>(a[b.dataset.v]=b.textContent,a),{});
function periods(){const K=Object.keys(S().days).filter(k=>ISO.test(k)&&H(k).period).sort(),P=[];K.forEach(k=>{const p=H(k).period,l=P[P.length-1];if(p==='start'||!l||l.ended||diff(l.e,k)>7)P.push({s:k,e:k,ended:p==='end'});else{l.e=k;if(p==='end')l.ended=true}});const map=new Map();P.forEach(p=>{for(let k=p.s,n=1;k<=p.e;k=add(k,1),n++)map.set(k,n)});return {P,map}}
// [happened?, word] or null when nothing was logged
function mark(t,k,per){const h=H(k);
if(t==='food'){const c=cal(k);return c==null?null:[c>OVER,n0(c)]}
if(t==='sleep')return h.sleep?[+h.sleep<7,SL[h.sleep]+'h']:null;
if(t==='crave'){const c=crv(k);return c.length?[true,c.length>1?'both':c[0]]:h.crave?[false,'none']:null}
if(t==='period')return per.map.has(k)?[true,'day '+per.map.get(k)]:null;
if(t==='poop')return h.bm?[h.bm!=='0',h.bm==='0'?'none':h.bme||'yes']:null;
if(t==='mood'){const m=h.mood||[],l=m.find(x=>LOW[x]);return l?[true,LOW[l]]:m.length?[false,'ok']:null}
if(t==='move')return h.steps?[h.steps==='y',h.steps==='y'?'10k':'under']:null;
if(t==='work'){const p=h.ptx||(h.pt?[h.pt]:[]);if(!p.length)return null;const q=p.filter(x=>x!=='none');return q.length?[true,{run:'run',circuit:'cardio',str:'lift'}[q[0]]||q[0]]:[false,'rest']}
return null}
function drawCal(per){const tk=S().key(S().today());if(!M){const c=S().cur;M=new Date(c.getFullYear(),c.getMonth(),1,12)}
const y=M.getFullYear(),m=M.getMonth(),nd=new Date(y,m+1,0).getDate(),off=new Date(y,m,1).getDay(),L=MARKS.filter(t=>ON.has(t[0])).map(t=>t[0]),one=L.length===1?L[0]:null,cols=L.length>4?3:Math.min(2,L.length||1),sz=L.length>4?13:19;
const ks=[];for(let d=1;d<=nd;d++)ks.push(S().key(new Date(y,m,d,12)));
const cnt=t=>ks.filter(k=>(mark(t,k,per)||[])[0]).length;
const c='<i class="cd e"></i>'.repeat(off)+ks.map((k,i)=>{let b='',any=false;
if(one){const r=mark(one,k,per);any=!!(r&&r[0]);b=(any?seal(one,'sbig'):'<i class="nob"></i>')+`<span class="wd">${r?r[1]:''}</span>`}
else b=`<span class="sg" style="--s:${sz}px;grid-template-columns:repeat(${cols},${sz}px)">${L.map(t=>{const r=mark(t,k,per);if(r&&r[0]){any=true;return seal(t,'')}return '<i></i>'}).join('')}</span>`;
return `<button class="cd${any?' has':''}${k===tk?' td':''}${k===SEL?' sel':''}" data-cd="${k}"><b>${i+1}</b>${b}</button>`}).join('');
$('cal').innerHTML=`<div class="cnav"><button data-cm="-1" aria-label="Previous month">‹</button><b>${M.toLocaleDateString([],{month:'long',year:'numeric'})}</b><button data-cm="1" aria-label="Next month">›</button></div>
<div class="tg">${MARKS.map(([t,n])=>`<button data-tg="${t}" aria-pressed="${ON.has(t)}">${seal(t,'')}<span>${n}</span><small>${cnt(t)} days</small></button>`).join('')}</div>
<div class="cgrid">${[...'SMTWTFS'].map(w=>`<div class="cw">${w}</div>`).join('')}${c}</div>${SEL?detail(per):''}`}
function detail(per){const h=H(SEL),c=cal(SEL),R=[],MO=moods(),pt=(h.ptx||(h.pt?[h.pt]:[])).map(x=>({run:'Run',circuit:'Cardio',str:'Strength',none:'Rest'})[x]);
if(has(SEL))R.push(['food',c!=null?n0(c)+' cal · '+n0(sweet(SEL))+' sweets':'Ate out']);
if(h.sleep)R.push(['sleep',SL[h.sleep]+' h']);
const cr=[crv(SEL).join(' + '),h.craveLv==='2'?'strong':'',{2:'hungry',3:'starving'}[h.hunger]||''].filter(Boolean).join(' · ');if(cr)R.push(['crave',cr]);
if(per.map.has(SEL))R.push(['period','Day '+per.map.get(SEL)]);
if(h.bm)R.push(['poop',h.bm==='0'?'None':h.bme||'Yes']);
const mo=(h.mood||[]).map(x=>MO[x]||x).join(' ');if(mo)R.push(['mood',mo]);
const mv=pt.concat(h.steps==='y'?['10k+ steps']:[]).join(' · ');if(mv)R.push(['move',mv]);
return `<div class="cdet"><div class="cdh"><b>${D(SEL).toLocaleDateString([],{weekday:'short',month:'short',day:'numeric'})}</b><button class="cgo" data-cgo="${SEL}">Open day</button></div>${R.map(([t,x])=>`<div class="kv"><span>${seal(t)}${TOP.find(a=>a[0]===t)[1]}</span><b>${x}</b></div>`).join('')||'<p class="nt">Nothing logged</p>'}</div>`}
const insRow=t=>{const r=[...document.querySelectorAll('#ins .rp,#ins .in')].find(r=>((r.querySelector('b')||{}).textContent||'')===t);const sp=r&&r.querySelector('span');return sp?`<h4>${t}</h4><div class="ib">${sp.innerHTML}</div>`:''};
const A=(u,t)=>`<a href="https://pubmed.ncbi.nlm.nih.gov/${u}/" target="_blank" rel="noopener">${t}</a>`,W=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const EV={s:'<em>Strong</em>',m:'<em class="mid">Some evidence</em>',l:'<em class="low">Early or weak</em>'};
const COCH=W('https://www.cochrane.org/about-us/news/featured-review-how-simple-changes-food-environments-could-reduce-overconsumption','Cochrane, 12 studies'),PLAN=W('https://research-portal.uu.nl/en/publications/planning-to-break-habits-efficacy-mechanisms-and-boundary-conditi/','snack habit studies');
const RS={
food:[`${EV.s}Protein keeps you full longer than carbs or fat (${A('18469287','review')}).`,`${EV.m}People who write down what they eat tend to lose more (${A('21185970','22 studies')}).`,`${EV.l}Moving snacks farther away cut how much people ate by about 19% (${COCH}).`],
sleep:[`${EV.s}Short sleep makes people eat about 250–385 cal more a day (${A('27804960','11 studies')}, ${A('30870662','41 trials')}).`,`${EV.m}Overweight adults who slept about 1 hour more ate 270 cal less a day, without dieting (${A('35129580','trial, 80 people')}).`],
crave:[`${EV.m}A plan with a trigger and a swap works better than “I won’t eat it” (${PLAN}).`,`${EV.l}A brisk 15-minute walk lowered sugar cravings (${A('25760042','trial, 47 people')}).`],
period:[`${EV.m}Doctors’ guideline: get checked if cycles keep going past 45 days, or you miss 3 months. Stress, weight loss and a lot of exercise can cause it (${W('https://www.endocrine.org/clinical-practice-guidelines/hypothalamic-amenorrhea','Endocrine Society')}).`],
poop:[`${EV.m}Kiwi, prunes and rye bread can help with constipation (${W('https://www.cambridge.org/core/journals/proceedings-of-the-nutrition-society/article/dietary-management-of-chronic-constipation-a-review-of-evidencebased-strategies-and-clinical-guidelines/F83DAC358FF4253E61AE7B82E420E612/core-reader','review of trials')}).`],
mood:[`${EV.m}People who walk more have fewer low-mood symptoms. This is a link, not proof (${A('39680407','33 studies')}).`],
move:[`${EV.s}A workout usually doesn’t make you eat more that day (${A('23274127','meta-analysis')}).`]};
const DO={food:'Protein first at every meal. Then one treat.',sleep:'When I brush my teeth, my phone goes away for the night.',crave:'When I pass the candy bowl, I pick one and save the rest.',period:'Show your doctor these dates.',poop:'Kiwi or prunes every day, with a full glass of water.',mood:'When I feel moody, I walk before I eat.',move:'When lunch ends, I walk 10 minutes.'};
const study=t=>`<div class="do"><small>Do this</small>${DO[t]}</div><div class="st">${RS[t].map(x=>`<p>${x}</p>`).join('')}</div>`;
const kv=(a,b)=>`<div class="kv"><span>${a}</span><b>${b}</b></div>`;
function cards(per){const tk=S().key(S().today()),K=Object.keys(S().days).filter(k=>ISO.test(k)&&k<=tk).sort();
const L14=[];for(let i=0;i<14;i++)L14.push(add(tk,-i));
const dn=K.filter(k=>k<tk&&cal(k)!=null&&S().isDoneDay(k)),avg=a=>a.reduce((x,k)=>x+cal(k),0)/a.length;
// calories on days with something vs days without it; only shown with 5+ days each
const gap=(f,g,label)=>{const a=dn.filter(f),b=dn.filter(g);if(a.length<5||b.length<5)return kv(label,'needs more days');const d=Math.round(avg(a)-avg(b));return kv(label,(d>0?'+':'−')+n0(Math.abs(d))+' cal')+`<p class="nt">From ${a.length} days compared with ${b.length} others. Still a small number, so treat it as a hint.</p>`};
const best=f=>{let b=0,r=0;if(!K.length)return 0;for(let k=K[0];k<=tk;k=add(k,1)){r=f(k)?r+1:0;if(r>b)b=r}return b};
const wk=f=>{const w=[];for(let i=7;i>=0;i--){let c=0;for(let j=0;j<7;j++)if(f(add(tk,-(i*7+j))))c++;w.push(c)}return `<h4>Days a week, last 8 weeks</h4><div class="w8">${w.map(c=>`<span><i style="height:${2+c*5}px"></i>${c}</span>`).join('')}</div>`};
const X={
food(){const d=dn.slice(-14);if(!d.length)return ['–','Log a few days first',''];const sw=d.reduce((x,k)=>x+sweet(k),0)/d.length;
return [n0(avg(d))+' cal a day',`goal 1,730 · sweets ${n0(sw)}`,kv('Days over',d.filter(k=>cal(k)>OVER).length+' of '+d.length)+['Empty calories','Your most filling foods'].map(insRow).join('')]},
sleep(){const n=L14.filter(k=>H(k).sleep),g=n.filter(k=>+H(k).sleep>=7);return n.length?[`${g.length} of ${n.length} nights 7h+`,'last 2 weeks',gap(k=>H(k).sleep&&+H(k).sleep<7,k=>+H(k).sleep>=7,'After short nights you eat')+kv('Best streak',best(k=>+H(k).sleep>=7)+' nights')]:['–','Not logged yet','']},
crave(){const n=L14.filter(k=>crv(k).length),c=t=>n.filter(k=>crv(k).includes(t)).length,hg=L14.filter(k=>['2','3'].includes(H(k).hunger)).length;return [n.length?`${n.length} day${n.length>1?'s':''}`:'No cravings logged','last 2 weeks',kv('Sweet',c('sweet')+' days')+kv('Salty',c('salty')+' days')+kv('Hungry',hg+' days')+gap(k=>crv(k).length,k=>!crv(k).length&&(H(k).crave||[]).length,'On craving days you eat')]},
period(){const P=per.P,l=P[P.length-1];if(!l)return ['–','Not logged yet',''];const on=!l.ended&&diff(l.e,tk)<=1,since=diff(l.s,tk)+1;const len=p=>diff(p.s,p.e)+1;
return [on?'Day '+since:`Ended ${md(l.e)}`,on?'started '+md(l.s):'day '+since+' since it started',P.slice(-6).reverse().map(p=>{const i=P.indexOf(p);return kv(md(p.s)+' – '+(p.ended?md(p.e):'?'),len(p)+' days'+(i?` · ${diff(P[i-1].s,p.s)} days after the last`:''))}).join('')+'<p class="nt">No predictions: your cycle is irregular, so a date would be a guess.</p>']},
poop(){const n=L14.filter(k=>H(k).bm),w=n.filter(k=>H(k).bm!=='0'),hd=w.filter(k=>H(k).bme==='hard').length,went=k=>H(k).bm&&H(k).bm!=='0',f=dn.slice(-14);return n.length?[`${w.length} of ${n.length} days`,`hard ${hd} of ${w.length} times`,kv('Best streak',best(went)+' days')+(f.length?kv('Fiber',Math.round(f.reduce((x,k)=>x+S().fiberOf(S().days[k]),0)/f.length)+' g a day'):'')+wk(went)]:['–','Not logged yet','']},
mood(){const c={},MO=moods();L14.forEach(k=>(H(k).mood||[]).forEach(x=>c[x]=(c[x]||0)+1));const T=Object.entries(c).sort((a,b)=>b[1]-a[1]);const st=L14.filter(k=>H(k).stress);return [T.length?'Mostly '+(MO[T[0][0]]||T[0][0]):'Not logged yet','last 2 weeks',T.map(([m,n])=>{const a=K.filter(k=>(H(k).mood||[]).includes(m)),sh=a.filter(k=>H(k).sleep&&+H(k).sleep<7).length;return kv(MO[m]||m,n+' day'+(n>1?'s':'')+(sh?` · ${sh} after short sleep`:''))}).join('')+kv('Stressful days',st.filter(k=>H(k).stress!=='1').length+' of '+st.length)]},
move(){const n=L14.filter(k=>H(k).pt),p=n.filter(k=>H(k).pt!=='none').length,s=L14.filter(k=>H(k).steps),y=s.filter(k=>H(k).steps==='y').length;return [`${p} of ${n.length} days`,`10k steps on ${y} of ${s.length} days`,gap(k=>H(k).pt&&H(k).pt!=='none',k=>H(k).pt==='none','On exercise days you eat')+kv('Best 10k streak',best(k=>H(k).steps==='y')+' days')]}};
// one habit at a time: whichever is off track most this week
function focus(){const w=(o,f)=>{let c=0,n=0;for(let i=1;i<=7;i++){const v=f(add(tk,-(i+o)));if(v!=null){n++;if(v)c++}}return [c,n]};
const sl=k=>H(k).sleep?+H(k).sleep<7:null,sw=k=>cal(k)!=null?sweet(k)>200:null;
const a=w(0,sl),b=w(0,sw);if(a[1]+b[1]<4)return '';const t=(a[1]?a[0]/a[1]:0)>=(b[1]?b[0]/b[1]:0)?'sleep':'crave',f=t==='sleep'?sl:sw,now=w(0,f),was=w(7,f);
if(!now[0])return '';
return `<div class="fx"><div class="fxh">${seal(t,'')}<div><small>Work on this one thing</small><b>${t==='sleep'?'Sleep 7 hours':'Keep sweets under 200'}</b></div></div><p class="fxp">“${DO[t]}”</p><div class="fxw"><div><b>${now[0]} of ${now[1]}</b>${t==='sleep'?'short nights':'days over 200'}, last 7 days</div>${was[1]?`<div><b>${was[0]} of ${was[1]}</b>the week before</div>`:''}</div><p class="fxy">Why: ${(t==='sleep'?RS.sleep[1]:RS.crave[0]).replace(/<em.*?<\/em>/,'')}</p></div>`}
$('topics').innerHTML=focus()+TOP.filter(t=>MARKS.some(m=>m[2]===t[0]&&ON.has(m[0]))).map(([t,n])=>{const [a,b,d]=X[t]();return `<div class="tc t-${t}${OPEN===t?' open':''}"><button type="button" class="tch" data-tc="${t}" aria-expanded="${OPEN===t}"><img class="seal" src="icons/s/${t}.svg" alt=""><span class="tcn">${n}</span><b>${a}</b><small>${b}</small><i class="chv">${OPEN===t?'−':'+'}</i></button>${OPEN===t?`<div class="tcb">${d}${study(t)}</div>`:''}</div>`}).join('')}
function draw(){if(!$('cal')||!S())return;const per=periods();drawCal(per);cards(per)}
function tab(t){document.body.dataset.tab=t;document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-current',b.dataset.tab===t?'page':'false'));const w=$('wt'),ms=document.querySelector('section[aria-label="Meals"]');if(t==='cal'){$('calsec').after(w);draw()}else ms.before(w);scrollTo(0,0)}
let tm=null;const sched=()=>{clearTimeout(tm);tm=setTimeout(()=>{try{draw()}catch(e){console.error(e)}},80)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-cm],[data-cd],[data-cgo],[data-tg],[data-tc],[data-hg],#tabs button');if(!b)return;const d=b.dataset;
if(d.tab)tab(d.tab);
else if(d.hg){window.HOPEN=window.HOPEN===d.hg?null:d.hg;document.querySelectorAll('#hab .hg').forEach(g=>{const o=g.classList.contains('t-'+window.HOPEN);g.classList.toggle('open',o);g.firstElementChild.setAttribute('aria-expanded',o)})}
else if(d.cm){M=new Date(M.getFullYear(),M.getMonth()+ +d.cm,1,12);SEL=null;draw()}
else if(d.cd){SEL=SEL===d.cd?null:d.cd;draw()}
else if(d.cgo){SEL=null;tab('today');S().goDay(d.cgo)}
else if(d.tg){ON.has(d.tg)?ON.delete(d.tg):ON.add(d.tg);try{localStorage.setItem('cal-on2',JSON.stringify([...ON]))}catch(_){}draw()}
else if(d.tc){OPEN=OPEN===d.tc?null:d.tc;draw()}});
const go=()=>{const hb=$('hab');if(!hb||!S()){setTimeout(go,200);return}
const n=document.createElement('nav');n.id='tabs';n.innerHTML='<button data-tab="today"><svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z"/></svg>Today</button><button data-tab="cal"><svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15.5" rx="3"/><path d="M8 3v4M16 3v4"/><path class="k" d="M7.5 11h9M7.5 15h6"/></svg>Calendar</button>';document.body.appendChild(n);tab('today');
new MutationObserver(sched).observe(hb,{childList:true,subtree:true});sched()};go();
})();
