// Two tabs (Today / Calendar). One calendar; each topic toggles on or off and has one card.
(function(){
const S=()=>window.SSA,D=k=>new Date(k+'T12:00'),add=(k,n)=>{const d=D(k);d.setDate(d.getDate()+n);return S().key(d)},diff=(a,b)=>Math.round((D(b)-D(a))/864e5);
const md=k=>D(k).toLocaleDateString([],{month:'short',day:'numeric'}),n0=x=>Math.round(x).toLocaleString(),$=id=>document.getElementById(id);
const OVER=1790,ISO=/^\d{4}-\d\d-\d\d$/;
const TOP=[['food','Food'],['sweet','Sweets'],['sleep','Sleep'],['crave','Cravings'],['period','Period'],['poop','Poop'],['mood','Mood'],['move','Exercise']];
// one rule everywhere: a stamp = good, or it happened. coral = too much or too little.
const KEY={food:['On plan','Over 1,730'],sweet:['200 or less','Over 200'],sleep:['6 hours or more','Under 6 hours'],crave:['Had a craving'],period:['Period'],poop:['Went'],mood:['Mood you logged'],move:['Worked out or 10k steps']};
// what the number under each stamp means, and the goal it is compared with
const GOAL={food:'goal 1,730',sweet:'goal 200',sleep:'goal 6h+'};
const NUM={period:'Ovulation and fertile days are estimates.',food:'Number = all calories you ate that day. Goal 1,730. Up to 60 over still counts as on plan.',sweet:'Number = all sweets calories you ate that day. Goal 200 or less.',sleep:'Number = hours you slept. Goal 6 or more.'};
const vs=(v,g)=>`${n0(v)} cal <small class="${v>g?'ov':''}">${v>g?n0(v-g)+' over '+n0(g):'goal '+n0(g)}</small>`;
const LOW={moody:'moody',anxious:'anxious',down:'down',foggy:'foggy',stressed:'stress'};
const seal=(t,c='seal')=>`<img class="${c}" src="icons/s/${t}.svg" alt="">`;
let M=null,SEL=null,ON='food',V='week',WK=0;try{const v=localStorage.getItem('cal-topic');if(KEY[v])ON=v}catch(_){}
const H=k=>((S().days[k]||{}).h)||{},has=k=>((S().days[k]||{}).items||[]).length>0;
const cal=k=>has(k)&&!S().isSpecialDay(k)?S().dayCal(S().days[k]):null,sweet=k=>has(k)?Math.round(S().tot(S().days[k]).S*S().KC.S):0;
const crv=k=>(H(k).crave||[]).filter(x=>x!=='none');
const SL={4:'<5',5:'5–6',6:'6–7',7:'7–8',8:'8+'};
const moods=()=>[...document.querySelectorAll('button[data-h=mood]')].reduce((a,b)=>(a[b.dataset.v]=b.textContent,a),{});
function periods(){const K=Object.keys(S().days).filter(k=>ISO.test(k)&&H(k).period).sort(),P=[];K.forEach(k=>{const p=H(k).period,l=P[P.length-1];if(p==='start'||!l||l.ended||diff(l.e,k)>7)P.push({s:k,e:k,ended:p==='end'});else{l.e=k;if(p==='end')l.ended=true}});const map=new Map();P.forEach(p=>{for(let k=p.s,n=1;k<=p.e;k=add(k,1),n++)map.set(k,n)});
// ovulation is about 14 days before a period starts, so past ones can be estimated; the next one is a guess from a 28-day cycle
const ov=new Set(),fe=new Set(),mk=s=>{const o=add(s,-14);if(!map.has(o)){ov.add(o);for(let j=-5;j<=1;j++)if(j&&!map.has(add(o,j)))fe.add(add(o,j))}return o};P.forEach(p=>mk(p.s));const l=P[P.length-1],next=l?mk(add(l.s,28)):null;return {P,map,ov,fe,next}}
// [state, word]: yes = stamp, up / down = coral arrow, no = word only
function mark(t,k,per){const h=H(k);
if(t==='food'){const c=cal(k);return c==null?null:[c<=OVER?'yes':'up',n0(c)]}
if(t==='sweet'){if(!has(k)||S().isSpecialDay(k))return null;const c=sweet(k);return [c<=200?'yes':'up',n0(c)]}
if(t==='sleep')return h.sleep?[+h.sleep>=6?'yes':'down',SL[h.sleep]+'h']:null;
if(t==='crave'){const c=crv(k);return c.length?['yes',c.length>1?'both':c[0]]:h.crave?['no','none']:null}
if(t==='period')return per.map.has(k)?['yes','day '+per.map.get(k)]:per.ov.has(k)?['ov','ovul.']:per.fe.has(k)?['fe','']:null;
if(t==='poop')return h.bm?h.bm==='0'?['no','none']:['yes',h.bme||'yes']:null;
if(t==='mood'){const m=h.mood||[],l=m.find(x=>LOW[x])||m[0];return l?['yes',l==='energetic'?'energy':LOW[l]||l]:null}
if(t==='move'){const p=(h.ptx||(h.pt?[h.pt]:[])).filter(x=>x!=='none'),k10=h.steps==='y';return p.length||k10?['yes',k10?'10k':{run:'run',circuit:'cardio',str:'lift'}[p[0]]||p[0]]:null}
return null}
const ARW={up:'M12 18V7M7 11.5l5-5 5 5',down:'M12 6v11M7 12.5l5 5 5-5'};
const pic=(t,r)=>!r?'<i class="pt0"></i>':r[0]==='yes'?seal(t,'pt'):ARW[r[0]]?`<i class="pt bad"><svg viewBox="0 0 24 24"><path d="${ARW[r[0]]}"/></svg></i>`:r[0]==='ov'?'<i class="pt ovu">✿</i>':r[0]==='fe'?'<i class="pt fer"></i>':'<i class="pt0"></i>';
const legend=(t)=>`<div class="lg"><span>${seal(t,'')}${KEY[t][0]}</span>${KEY[t][1]?`<span>${pic(t,[t==='sleep'?'down':'up'])}${KEY[t][1]}</span>`:''}${t==='period'?'<span><i class="pt ovu">✿</i>Ovulation</span><span><i class="pt fer"></i>Fertile</span>':''}</div>`;
function drawCal(per){const tk=S().key(S().today()),sw=`<div class="seg"><button data-v="week" aria-pressed="${V==='week'}">Week</button><button data-v="month" aria-pressed="${V==='month'}">Month</button></div>`;
if(V==='week'){const end=add(tk,WK*7),d=[];for(let i=6;i>=0;i--)d.push(add(end,-i));
$('cal').innerHTML=sw+`<div class="cnav"><button data-w="-1" aria-label="Previous week">‹</button><b>${WK?md(d[0])+' – '+md(d[6]):'Last 7 days'}</b><button data-w="1" aria-label="Next week"${WK>=0?' disabled':''}>›</button></div>
<div class="wg"><span></span>${d.map(k=>`<button class="wd0${k===tk?' td':''}${k===SEL?' sel':''}" data-cd="${k}">${'SMTWTFS'[D(k).getDay()]}<b>${D(k).getDate()}</b></button>`).join('')}${TOP.map(([t,n])=>`<button class="wn" data-tg="${t}">${n}${GOAL[t]?`<small>${GOAL[t]}</small>`:''}</button>${d.map(k=>{const r=mark(t,k,per);return `<span class="wc${r&&ARW[r[0]]?' b':''}">${pic(t,r)}${r&&!(t==='period'&&r[0]==='no')?`<small>${r[1].replace(/^([<\d–-]+\+?)h$/,'$1').replace('day ','day')}</small>`:''}</span>`}).join('')}`).join('')}</div>
<div class="lg"><span>${seal('food','')}Good or done</span><span>${pic('food',['up'])}Too much</span><span>${pic('food',['down'])}Too little</span></div><p class="nt nk">Food and sweets show the total calories you ate that day. Sleep shows hours.</p>${SEL?detail(per):''}`;return}
if(!M){const c=S().cur;M=new Date(c.getFullYear(),c.getMonth(),1,12)}
const y=M.getFullYear(),m=M.getMonth(),nd=new Date(y,m+1,0).getDate(),off=new Date(y,m,1).getDay();
const c='<i class="cd e"></i>'.repeat(off)+Array.from({length:nd},(_,i)=>{const k=S().key(new Date(y,m,i+1,12)),r=mark(ON,k,per);return `<button class="cd${r?' has':''}${r&&ARW[r[0]]?' b':''}${k===tk?' td':''}${k===SEL?' sel':''}" data-cd="${k}"><b>${i+1}</b>${pic(ON,r)}<span class="wd">${r?r[1]:''}</span></button>`}).join('');
$('cal').innerHTML=sw+`<div class="tg">${TOP.map(([t,n])=>`<button data-tg="${t}" aria-pressed="${ON===t}">${seal(t,'')}<span>${n}</span></button>`).join('')}</div>
<div class="cnav"><button data-cm="-1" aria-label="Previous month">‹</button><b>${M.toLocaleDateString([],{month:'long',year:'numeric'})}</b><button data-cm="1" aria-label="Next month">›</button></div>${legend(ON)}${NUM[ON]?`<p class="nt nk">${NUM[ON]}</p>`:''}
<div class="cgrid">${[...'SMTWTFS'].map(w=>`<div class="cw">${w}</div>`).join('')}${c}</div>${SEL?detail(per):''}`}
function detail(per){const h=H(SEL),c=cal(SEL),R=[],MO=moods(),pt=(h.ptx||(h.pt?[h.pt]:[])).map(x=>({run:'Run',circuit:'Cardio',str:'Strength',none:'Rest'})[x]);
if(has(SEL))R.push(['food',c!=null?vs(c,1730):'Ate out']);if(c!=null)R.push(['sweet',vs(sweet(SEL),200)]);
if(h.sleep)R.push(['sleep',SL[h.sleep]+' h']);
const cr=[crv(SEL).join(' + '),h.craveLv==='2'?'strong':'',{2:'hungry',3:'starving'}[h.hunger]||''].filter(Boolean).join(' · ');if(cr)R.push(['crave',cr]);
if(per.map.has(SEL))R.push(['period','Day '+per.map.get(SEL)]);
if(h.bm)R.push(['poop',h.bm==='0'?'None':h.bme||'Yes']);
const mo=(h.mood||[]).map(x=>MO[x]||x).join(' ');if(mo)R.push(['mood',mo]);
const mv=pt.concat(h.steps==='y'?['10k+ steps']:[]).join(' · ');if(mv)R.push(['move',mv]);
return `<div class="cdet"><div class="cdh"><b>${D(SEL).toLocaleDateString([],{weekday:'short',month:'short',day:'numeric'})}</b><button class="cgo" data-cgo="${SEL}">Open day</button></div>${R.map(([t,x])=>`<div class="kv"><span>${seal(t)}${TOP.find(a=>a[0]===t)[1]}</span><b>${x}</b></div>`).join('')||'<p class="nt">Nothing logged</p>'}</div>`}
const insRow=t=>{const r=[...document.querySelectorAll('#ins .rp,#ins .in')].find(r=>((r.querySelector('b')||{}).textContent||'')===t);const sp=r&&r.querySelector('span');return sp?`<h4>${t==='Empty calories'?'Which sweets':t}</h4><div class="ib">${sp.innerHTML}</div>`:''};
const A=(u,t)=>`<a href="https://pubmed.ncbi.nlm.nih.gov/${u}/" target="_blank" rel="noopener">${t}</a>`,W=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const EV={s:'<em>Strong</em>',m:'<em class="mid">Some evidence</em>',l:'<em class="low">Early or weak</em>'};
const COCH=W('https://www.cochrane.org/about-us/news/featured-review-how-simple-changes-food-environments-could-reduce-overconsumption','Cochrane, 12 studies'),PLAN=W('https://research-portal.uu.nl/en/publications/planning-to-break-habits-efficacy-mechanisms-and-boundary-conditi/','snack habit studies');
const RS={
food:[`${EV.s}Protein keeps you full longer than carbs or fat (${A('18469287','review')}).`,`${EV.m}People who write down what they eat tend to lose more (${A('21185970','22 studies')}).`,`${EV.l}Moving snacks farther away cut how much people ate by about 19% (${COCH}).`],
sweet:null,
sleep:[`${EV.s}Short sleep makes people eat about 250–385 cal more a day (${A('27804960','11 studies')}, ${A('30870662','41 trials')}).`],
crave:[`${EV.m}A plan with a trigger and a swap works better than “I won’t eat it” (${PLAN}).`,`${EV.l}A brisk 15-minute walk lowered sugar cravings (${A('25760042','trial, 47 people')}).`],
period:[`${EV.m}Doctors’ guideline: get checked if cycles keep going past 45 days, or you miss 3 months. Stress, weight loss and a lot of exercise can cause it (${W('https://www.endocrine.org/clinical-practice-guidelines/hypothalamic-amenorrhea','Endocrine Society')}).`],
poop:[`${EV.m}Kiwi, prunes and rye bread can help with constipation (${W('https://www.cambridge.org/core/journals/proceedings-of-the-nutrition-society/article/dietary-management-of-chronic-constipation-a-review-of-evidencebased-strategies-and-clinical-guidelines/F83DAC358FF4253E61AE7B82E420E612/core-reader','review of trials')}).`],
mood:[`${EV.m}People who walk more have fewer low-mood symptoms. This is a link, not proof (${A('39680407','33 studies')}).`],
move:[`${EV.s}A workout usually doesn’t make you eat more that day (${A('23274127','meta-analysis')}).`]};
RS.sweet=[RS.crave[0],RS.food[2]];
const DO={sweet:'When I pass the candy bowl, I pick one and save the rest.',food:'Protein first at every meal. Then one treat.',sleep:'Short night? Protein first, and just one treat.',crave:'Craving? Walk 15 minutes, then decide.',period:'Show your doctor these dates.',poop:'Kiwi or prunes every day, with a full glass of water.',mood:'When I feel moody, I walk before I eat.',move:'When lunch ends, I walk 10 minutes.'};
const study=t=>`<p class="do">${DO[t]}</p><details class="st"><summary>Why?</summary>${RS[t].map(x=>`<p>${x}</p>`).join('')}</details>`;
const kv=(a,b)=>`<div class="kv"><span>${a}</span><b>${b}</b></div>`;
function cards(per){const tk=S().key(S().today()),K=Object.keys(S().days).filter(k=>ISO.test(k)&&k<=tk).sort();
const L14=[];for(let i=0;i<14;i++)L14.push(add(tk,-i));
const dn=K.filter(k=>k<tk&&cal(k)!=null&&S().isDoneDay(k)),avg=a=>a.reduce((x,k)=>x+cal(k),0)/a.length;
// calories on days with something vs days without it; only shown with 5+ days each
const gap=(f,g,label)=>{const a=dn.filter(f),b=dn.filter(g);if(a.length<5||b.length<5)return '';const d=Math.round(avg(a)-avg(b));return kv(label,n0(Math.abs(d))+' cal '+(d>0?'more':'less')+' a day')+`<p class="nt">From ${a.length} days compared with ${b.length} others. Still a small number, so treat it as a hint.</p>`};
const best=f=>{let b=0,r=0;if(!K.length)return 0;for(let k=K[0];k<=tk;k=add(k,1)){r=f(k)?r+1:0;if(r>b)b=r}return b};
const wk=f=>{const w=[];for(let i=7;i>=0;i--){let c=0;for(let j=0;j<7;j++)if(f(add(tk,-(i*7+j))))c++;w.push(c)}return `<h4>Days a week, last 8 weeks</h4><div class="w8">${w.map(c=>`<span><i style="height:${2+c*5}px"></i>${c}</span>`).join('')}</div>`};
const X={
food(){const d=dn.slice(-14);if(!d.length)return ['Not logged','',''];const sw=d.reduce((x,k)=>x+sweet(k),0)/d.length;
return [n0(avg(d))+' cal','all food, average a day<br>goal 1,730',kv('Days over the goal',d.filter(k=>cal(k)>OVER).length+' of '+d.length)+insRow('Your most filling foods')]},
sweet(){const d=dn.slice(-14);if(!d.length)return ['Not logged','',''];const sw=d.reduce((x,k)=>x+sweet(k),0)/d.length;return [n0(sw)+' cal','sweets only, average a day<br>goal 200',kv('Days over 200',d.filter(k=>sweet(k)>200).length+' of '+d.length)+insRow('Empty calories')]},
sleep(){const n=L14.filter(k=>H(k).sleep),g=n.filter(k=>+H(k).sleep<6).length;return n.length?[`${g} of ${n.length} nights`,'were under 6 hours',gap(k=>H(k).sleep&&+H(k).sleep<6,k=>+H(k).sleep>=6,'After short nights you eat')]:['Not logged','','']},
crave(){const n=L14.filter(k=>crv(k).length),c=t=>n.filter(k=>crv(k).includes(t)).length,hg=L14.filter(k=>['2','3'].includes(H(k).hunger)).length;return [n.length?`${n.length} day${n.length>1?'s':''}`:'None','',kv('Sweet',c('sweet')+' days')+kv('Salty',c('salty')+' days')+kv('Hungry',hg+' days')+gap(k=>crv(k).length,k=>!crv(k).length&&(H(k).crave||[]).length,'On craving days you eat')]},
period(){const P=per.P,l=P[P.length-1];if(!l)return ['Not logged','',''];const on=!l.ended&&diff(l.e,tk)<=1,since=diff(l.s,tk)+1;const len=p=>diff(p.s,p.e)+1;
return [on?'Day '+since:`Ended ${md(l.e)}`,on?'started '+md(l.s):'day '+since+' since it started',P.slice(-6).reverse().map(p=>{const i=P.indexOf(p);return kv(md(p.s)+' – '+(p.ended?md(p.e):'?'),len(p)+' days')}).join('')+(P.length>1?kv('Between the last two',diff(P[P.length-2].s,l.s)+' days'):'')+kv('Last ovulation, estimate','~'+md(add(l.s,-14)))+kv('Next, only if 28 days','~'+md(per.next))+'<p class="nt">Your cycle is irregular, so these can be off by weeks, or it may not happen every cycle. Don’t use them for birth control.</p>']},
poop(){const n=L14.filter(k=>H(k).bm),w=n.filter(k=>H(k).bm!=='0'),hd=w.filter(k=>H(k).bme==='hard').length,went=k=>H(k).bm&&H(k).bm!=='0',f=dn.slice(-14);return n.length?[`${w.length} of ${n.length} days`,`you went · hard ${hd} times`,kv('Best streak',best(went)+' days')+(f.length?kv('Fiber',Math.round(f.reduce((x,k)=>x+S().fiberOf(S().days[k]),0)/f.length)+' g a day'):'')+wk(went)]:['Not logged','','']},
mood(){const c={},MO=moods();L14.forEach(k=>(H(k).mood||[]).forEach(x=>c[x]=(c[x]||0)+1));L14.forEach(k=>{if('23'.includes(H(k).stress||'x')&&!(H(k).mood||[]).includes('stressed'))c.stressed=(c.stressed||0)+1});const T=Object.entries(c).sort((a,b)=>b[1]-a[1]);return [T.length?'Mostly '+(MO[T[0][0]]||T[0][0]).toLowerCase():'Not logged','',T.map(([m,n])=>{const a=K.filter(k=>(H(k).mood||[]).includes(m)),sh=a.filter(k=>H(k).sleep&&+H(k).sleep<6).length;return kv(MO[m]||m,n+' day'+(n>1?'s':'')+(sh?` · ${sh} after short sleep`:''))}).join('')]},
move(){const n=L14.filter(k=>H(k).pt),p=n.filter(k=>H(k).pt!=='none').length,s=L14.filter(k=>H(k).steps),y=s.filter(k=>H(k).steps==='y').length;return [`${p} workouts`,'',kv('10k steps',y+' days')+gap(k=>H(k).pt&&H(k).pt!=='none',k=>H(k).pt==='none','On exercise days you eat')+kv('Best 10k streak',best(k=>H(k).steps==='y')+' days')]}};
$('topics').innerHTML=V==='week'?`<div class="card7"><h3 class="ct">One thing to work on</h3><div class="tp sm">${seal('sweet','')}<div><b>Sweets</b><small>200 cal or less a day</small></div></div><p class="do">${DO.sweet}</p></div>`:(()=>{const n=TOP.find(t=>t[0]===ON)[1],[a,b,d]=X[ON]();return `<div class="card7"><h3 class="ct">${n}${ON==='period'?'':', last 2 weeks'}</h3><div class="tp">${seal(ON,'')}<div><b>${a}</b>${b?`<small>${b}</small>`:''}</div></div>${d}${study(ON)}</div>`})()}
function draw(){if(!$('cal')||!S())return;const per=periods();drawCal(per);cards(per)}
function tab(t){document.body.dataset.tab=t;document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-current',b.dataset.tab===t?'page':'false'));const w=$('wt'),ms=document.querySelector('section[aria-label="Meals"]');if(t==='cal'){$('calsec').after(w);draw()}else ms.before(w);scrollTo(0,0)}
let tm=null;const sched=()=>{clearTimeout(tm);tm=setTimeout(()=>{try{draw()}catch(e){console.error(e)}},80)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-cm],[data-cd],[data-cgo],[data-tg],.seg [data-v],[data-w],[data-hg],#tabs button');if(!b)return;const d=b.dataset;
if(d.tab)tab(d.tab);
else if(d.hg){window.HOPEN=window.HOPEN===d.hg?null:d.hg;document.querySelectorAll('#hab .hg').forEach(g=>{const o=g.classList.contains('t-'+window.HOPEN);g.classList.toggle('open',o);g.firstElementChild.setAttribute('aria-expanded',o)})}
else if(d.cm){M=new Date(M.getFullYear(),M.getMonth()+ +d.cm,1,12);SEL=null;draw()}
else if(d.cd){SEL=SEL===d.cd?null:d.cd;draw()}
else if(d.cgo){SEL=null;tab('today');S().goDay(d.cgo)}
else if(d.v){V=d.v;SEL=null;draw()}
else if(d.w){WK=Math.min(0,WK+ +d.w);SEL=null;draw()}
else if(d.tg){ON=d.tg;V='month';SEL=null;try{localStorage.setItem('cal-topic',ON)}catch(_){}draw();if(b.classList.contains('wn'))scrollTo({top:0,behavior:'smooth'})}});
const go=()=>{const hb=$('hab');if(!hb||!S()){setTimeout(go,200);return}
const n=document.createElement('nav');n.id='tabs';n.innerHTML='<button data-tab="today"><svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z"/></svg>Today</button><button data-tab="cal"><svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15.5" rx="3"/><path d="M8 3v4M16 3v4"/><path class="k" d="M7.5 11h9M7.5 15h6"/></svg>Calendar</button>';document.body.appendChild(n);tab('today');
new MutationObserver(sched).observe(hb,{childList:true,subtree:true});sched()};go();
})();
