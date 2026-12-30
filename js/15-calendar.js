// Two tabs (Today / Calendar). One calendar; each topic toggles on or off and has one card.
(function(){
const S=()=>window.SSA,D=k=>new Date(k+'T12:00'),add=(k,n)=>{const d=D(k);d.setDate(d.getDate()+n);return S().key(d)},diff=(a,b)=>Math.round((D(b)-D(a))/864e5);
const md=k=>D(k).toLocaleDateString([],{month:'short',day:'numeric'}),n0=x=>Math.round(x).toLocaleString(),$=id=>document.getElementById(id);
const OVER=1790,ISO=/^\d{4}-\d\d-\d\d$/;
const TOP=[['food','Food'],['sleep','Sleep'],['crave','Cravings'],['period','Period'],['poop','Poop'],['mood','Mood'],['move','Exercise']];
// what a stamp means, in plain words
const CAP={all:'Tap a day to see it all',food:'Stamped: days on plan',sleep:'Stamped: nights under 6 hours',crave:'Stamped: days with a craving',period:'Stamped: period days',poop:'Stamped: days you went',mood:'Stamped: moody, anxious, down or foggy',move:'Stamped: worked out or 10k steps'};
const LOW={moody:'moody',anxious:'anxious',down:'down',foggy:'foggy'};
const seal=(t,c='seal')=>`<img class="${c}" src="icons/s/${t}.svg" alt="">`;
let M=null,SEL=null,ON='all';try{const v=localStorage.getItem('cal-topic');if(v&&CAP[v])ON=v}catch(_){}
const H=k=>((S().days[k]||{}).h)||{},has=k=>((S().days[k]||{}).items||[]).length>0;
const cal=k=>has(k)&&!S().isSpecialDay(k)?S().dayCal(S().days[k]):null,sweet=k=>has(k)?Math.round(S().tot(S().days[k]).S*S().KC.S):0;
const crv=k=>(H(k).crave||[]).filter(x=>x!=='none');
const SL={4:'<5',5:'5–6',6:'6–7',7:'7–8',8:'8+'};
const moods=()=>[...document.querySelectorAll('button[data-h=mood]')].reduce((a,b)=>(a[b.dataset.v]=b.textContent,a),{});
function periods(){const K=Object.keys(S().days).filter(k=>ISO.test(k)&&H(k).period).sort(),P=[];K.forEach(k=>{const p=H(k).period,l=P[P.length-1];if(p==='start'||!l||l.ended||diff(l.e,k)>7)P.push({s:k,e:k,ended:p==='end'});else{l.e=k;if(p==='end')l.ended=true}});const map=new Map();P.forEach(p=>{for(let k=p.s,n=1;k<=p.e;k=add(k,1),n++)map.set(k,n)});return {P,map}}
// [happened?, word] or null when nothing was logged
function mark(t,k,per){const h=H(k);
if(t==='food'){const c=cal(k);return c==null?null:[c<=OVER,n0(c)]}
if(t==='sleep')return h.sleep?[+h.sleep<6,SL[h.sleep]+'h']:null;
if(t==='crave'){const c=crv(k);return c.length?[true,c.length>1?'both':c[0]]:h.crave?[false,'none']:null}
if(t==='period')return per.map.has(k)?[true,'day '+per.map.get(k)]:null;
if(t==='poop')return h.bm?[h.bm!=='0',h.bm==='0'?'none':h.bme||'yes']:null;
if(t==='mood'){const m=h.mood||[],l=m.find(x=>LOW[x]);return l?[true,LOW[l]]:m.length?[false,'ok']:null}
if(t==='move'){const p=(h.ptx||(h.pt?[h.pt]:[])),q=p.filter(x=>x!=='none'),k10=h.steps==='y';if(!p.length&&!h.steps)return null;return q.length||k10?[true,k10?'10k':{run:'run',circuit:'cardio',str:'lift'}[q[0]]||q[0]]:[false,'rest']}
return null}
function drawCal(per){const tk=S().key(S().today());if(!M){const c=S().cur;M=new Date(c.getFullYear(),c.getMonth(),1,12)}
const y=M.getFullYear(),m=M.getMonth(),nd=new Date(y,m+1,0).getDate(),off=new Date(y,m,1).getDay(),one=ON==='all'?null:ON,L=TOP.map(t=>t[0]);
const ks=[];for(let d=1;d<=nd;d++)ks.push(S().key(new Date(y,m,d,12)));
const c='<i class="cd e"></i>'.repeat(off)+ks.map((k,i)=>{let b='',any=false;
if(one){const r=mark(one,k,per);any=!!(r&&r[0]);b=(any?seal(one,'sbig'):'<i class="nob"></i>')+`<span class="wd">${r?r[1]:''}</span>`}
else b=`<span class="sg" >${L.map(t=>{const r=mark(t,k,per);if(r&&r[0]){any=true;return seal(t,'')}return '<i></i>'}).join('')}</span>`;
return `<button class="cd${any?' has':''}${k===tk?' td':''}${k===SEL?' sel':''}" data-cd="${k}"><b>${i+1}</b>${b}</button>`}).join('');
$('cal').innerHTML=`<div class="tg">${[['all','All']].concat(TOP).map(([t,n])=>`<button data-tg="${t}" aria-pressed="${ON===t}">${seal(t,'')}<span>${n}</span></button>`).join('')}</div>
<div class="cnav"><button data-cm="-1" aria-label="Previous month">‹</button><b>${M.toLocaleDateString([],{month:'long',year:'numeric'})}</b><button data-cm="1" aria-label="Next month">›</button></div><p class="cap">${CAP[ON]}</p>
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
sleep:[`${EV.s}Short sleep makes people eat about 250–385 cal more a day (${A('27804960','11 studies')}, ${A('30870662','41 trials')}).`],
crave:[`${EV.m}A plan with a trigger and a swap works better than “I won’t eat it” (${PLAN}).`,`${EV.l}A brisk 15-minute walk lowered sugar cravings (${A('25760042','trial, 47 people')}).`],
period:[`${EV.m}Doctors’ guideline: get checked if cycles keep going past 45 days, or you miss 3 months. Stress, weight loss and a lot of exercise can cause it (${W('https://www.endocrine.org/clinical-practice-guidelines/hypothalamic-amenorrhea','Endocrine Society')}).`],
poop:[`${EV.m}Kiwi, prunes and rye bread can help with constipation (${W('https://www.cambridge.org/core/journals/proceedings-of-the-nutrition-society/article/dietary-management-of-chronic-constipation-a-review-of-evidencebased-strategies-and-clinical-guidelines/F83DAC358FF4253E61AE7B82E420E612/core-reader','review of trials')}).`],
mood:[`${EV.m}People who walk more have fewer low-mood symptoms. This is a link, not proof (${A('39680407','33 studies')}).`],
move:[`${EV.s}A workout usually doesn’t make you eat more that day (${A('23274127','meta-analysis')}).`]};
const DO={food:'Protein first at every meal. Then one treat.',sleep:'Short night? Protein first, and just one treat.',crave:'When I pass the candy bowl, I pick one and save the rest.',period:'Show your doctor these dates.',poop:'Kiwi or prunes every day, with a full glass of water.',mood:'When I feel moody, I walk before I eat.',move:'When lunch ends, I walk 10 minutes.'};
const study=t=>`<p class="do">${DO[t]}</p><details class="st"><summary>Why?</summary>${RS[t].map(x=>`<p>${x}</p>`).join('')}</details>`;
const kv=(a,b)=>`<div class="kv"><span>${a}</span><b>${b}</b></div>`;
function cards(per){const tk=S().key(S().today()),K=Object.keys(S().days).filter(k=>ISO.test(k)&&k<=tk).sort();
const L14=[];for(let i=0;i<14;i++)L14.push(add(tk,-i));
const dn=K.filter(k=>k<tk&&cal(k)!=null&&S().isDoneDay(k)),avg=a=>a.reduce((x,k)=>x+cal(k),0)/a.length;
// calories on days with something vs days without it; only shown with 5+ days each
const gap=(f,g,label)=>{const a=dn.filter(f),b=dn.filter(g);if(a.length<5||b.length<5)return '';const d=Math.round(avg(a)-avg(b));return kv(label,(d>0?'+':'−')+n0(Math.abs(d))+' cal')+`<p class="nt">From ${a.length} days compared with ${b.length} others. Still a small number, so treat it as a hint.</p>`};
const best=f=>{let b=0,r=0;if(!K.length)return 0;for(let k=K[0];k<=tk;k=add(k,1)){r=f(k)?r+1:0;if(r>b)b=r}return b};
const wk=f=>{const w=[];for(let i=7;i>=0;i--){let c=0;for(let j=0;j<7;j++)if(f(add(tk,-(i*7+j))))c++;w.push(c)}return `<h4>Days a week, last 8 weeks</h4><div class="w8">${w.map(c=>`<span><i style="height:${2+c*5}px"></i>${c}</span>`).join('')}</div>`};
const X={
food(){const d=dn.slice(-14);if(!d.length)return ['Not logged','',''];const sw=d.reduce((x,k)=>x+sweet(k),0)/d.length;
return [n0(avg(d))+' cal a day','your goal is 1,730',kv('Days over',d.filter(k=>cal(k)>OVER).length+' days')+kv('Sweets',n0(sw)+' cal a day')+['Empty calories','Your most filling foods'].map(insRow).join('')]},
sleep(){const n=L14.filter(k=>H(k).sleep),g=n.filter(k=>+H(k).sleep<6).length;return n.length?[g+(g===1?' short night':' short nights'),'under 6 hours',gap(k=>H(k).sleep&&+H(k).sleep<6,k=>+H(k).sleep>=6,'After short nights you eat')]:['Not logged','','']},
crave(){const n=L14.filter(k=>crv(k).length),c=t=>n.filter(k=>crv(k).includes(t)).length,hg=L14.filter(k=>['2','3'].includes(H(k).hunger)).length;return [n.length?`${n.length} day${n.length>1?'s':''}`:'None','',kv('Sweet',c('sweet')+' days')+kv('Salty',c('salty')+' days')+kv('Hungry',hg+' days')+gap(k=>crv(k).length,k=>!crv(k).length&&(H(k).crave||[]).length,'On craving days you eat')]},
period(){const P=per.P,l=P[P.length-1];if(!l)return ['Not logged','',''];const on=!l.ended&&diff(l.e,tk)<=1,since=diff(l.s,tk)+1;const len=p=>diff(p.s,p.e)+1;
return [on?'Day '+since:`Ended ${md(l.e)}`,on?'started '+md(l.s):'day '+since+' since it started',P.slice(-6).reverse().map(p=>{const i=P.indexOf(p);return kv(md(p.s)+' – '+(p.ended?md(p.e):'?'),len(p)+' days'+(i?` · ${diff(P[i-1].s,p.s)} days after the last`:''))}).join('')+'<p class="nt">No predictions: your cycle is irregular, so a date would be a guess.</p>']},
poop(){const n=L14.filter(k=>H(k).bm),w=n.filter(k=>H(k).bm!=='0'),hd=w.filter(k=>H(k).bme==='hard').length,went=k=>H(k).bm&&H(k).bm!=='0',f=dn.slice(-14);return n.length?[`${w.length} days`,`hard ${hd} times`,kv('Best streak',best(went)+' days')+(f.length?kv('Fiber',Math.round(f.reduce((x,k)=>x+S().fiberOf(S().days[k]),0)/f.length)+' g a day'):'')+wk(went)]:['Not logged','','']},
mood(){const c={},MO=moods();L14.forEach(k=>(H(k).mood||[]).forEach(x=>c[x]=(c[x]||0)+1));const T=Object.entries(c).sort((a,b)=>b[1]-a[1]);const st=L14.filter(k=>H(k).stress);return [T.length?'Mostly '+(MO[T[0][0]]||T[0][0]).toLowerCase():'Not logged','',T.map(([m,n])=>{const a=K.filter(k=>(H(k).mood||[]).includes(m)),sh=a.filter(k=>H(k).sleep&&+H(k).sleep<7).length;return kv(MO[m]||m,n+' day'+(n>1?'s':'')+(sh?` · ${sh} after short sleep`:''))}).join('')+kv('Stressful',st.filter(k=>H(k).stress!=='1').length+' days')]},
move(){const n=L14.filter(k=>H(k).pt),p=n.filter(k=>H(k).pt!=='none').length,s=L14.filter(k=>H(k).steps),y=s.filter(k=>H(k).steps==='y').length;return [`${p} workouts`,'',kv('10k steps',y+' days')+gap(k=>H(k).pt&&H(k).pt!=='none',k=>H(k).pt==='none','On exercise days you eat')+kv('Best 10k streak',best(k=>H(k).steps==='y')+' days')]}};
// one habit, shown as a week of stamps
const week=()=>{const w=[];for(let i=6;i>=0;i--)w.push(add(tk,-i));return `<div class="card7"><h3 class="ct">Sweets this week</h3><div class="w7">${w.map(k=>{const v=cal(k)==null?null:sweet(k)<=200;return `<span>${'SMTWTFS'[D(k).getDay()]}${v?seal('crave',''):`<i class="${v===false?'ov':''}"></i>`}<small>${v==null?'':n0(sweet(k))}</small></span>`}).join('')}</div><p class="cap">Stamped: 200 cal or less</p><p class="do">${DO.crave}</p></div>`};
const T2=ON==='all';
$('topics').innerHTML=T2?week()+`<div class="card7"><h3 class="ct">Last 2 weeks</h3>${TOP.map(([t,n])=>`<button type="button" class="hgh" data-tg="${t}">${seal(t)}<b>${n}</b><span>${X[t]()[0]}</span></button>`).join('')}</div>`:(()=>{const n=TOP.find(t=>t[0]===ON)[1],[a,b,d]=X[ON]();return `<div class="card7"><h3 class="ct">${n}, last 2 weeks</h3><div class="tp">${seal(ON,'')}<div><b>${a}</b>${b?`<small>${b}</small>`:''}</div></div>${d}${study(ON)}</div>`})()}
function draw(){if(!$('cal')||!S())return;const per=periods();drawCal(per);cards(per)}
function tab(t){document.body.dataset.tab=t;document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-current',b.dataset.tab===t?'page':'false'));const w=$('wt'),ms=document.querySelector('section[aria-label="Meals"]');if(t==='cal'){$('calsec').after(w);draw()}else ms.before(w);scrollTo(0,0)}
let tm=null;const sched=()=>{clearTimeout(tm);tm=setTimeout(()=>{try{draw()}catch(e){console.error(e)}},80)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-cm],[data-cd],[data-cgo],[data-tg],[data-hg],#tabs button');if(!b)return;const d=b.dataset;
if(d.tab)tab(d.tab);
else if(d.hg){window.HOPEN=window.HOPEN===d.hg?null:d.hg;document.querySelectorAll('#hab .hg').forEach(g=>{const o=g.classList.contains('t-'+window.HOPEN);g.classList.toggle('open',o);g.firstElementChild.setAttribute('aria-expanded',o)})}
else if(d.cm){M=new Date(M.getFullYear(),M.getMonth()+ +d.cm,1,12);SEL=null;draw()}
else if(d.cd){SEL=SEL===d.cd?null:d.cd;draw()}
else if(d.cgo){SEL=null;tab('today');S().goDay(d.cgo)}
else if(d.tg){ON=ON===d.tg?'all':d.tg;SEL=null;try{localStorage.setItem('cal-topic',ON)}catch(_){}draw();if(b.classList.contains('hgh'))scrollTo({top:0,behavior:'smooth'})}});
const go=()=>{const hb=$('hab');if(!hb||!S()){setTimeout(go,200);return}
const n=document.createElement('nav');n.id='tabs';n.innerHTML='<button data-tab="today"><svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z"/></svg>Today</button><button data-tab="cal"><svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15.5" rx="3"/><path d="M8 3v4M16 3v4"/><path class="k" d="M7.5 11h9M7.5 15h6"/></svg>Calendar</button>';document.body.appendChild(n);tab('today');
new MutationObserver(sched).observe(hb,{childList:true,subtree:true});sched()};go();
})();
