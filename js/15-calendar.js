// Two tabs (Today / Calendar). One calendar; each topic toggles on or off and has one card.
(function(){
const S=()=>window.SSA,D=k=>new Date(k+'T12:00'),add=(k,n)=>{const d=D(k);d.setDate(d.getDate()+n);return S().key(d)},diff=(a,b)=>Math.round((D(b)-D(a))/864e5);
const md=k=>D(k).toLocaleDateString([],{month:'short',day:'numeric'}),n0=x=>Math.round(x).toLocaleString(),$=id=>document.getElementById(id);
const OVER=1790,ISO=/^\d{4}-\d\d-\d\d$/;
const TOP=[['food','Food'],['sweet','Sweets'],['crave','Cravings'],['sleep','Sleep'],['move','Exercise'],['poop','Poop'],['period','Period'],['mood','Mood']];
// the week reads in three groups: eating, sleep and exercise, body and mood
const GRP={food:1,sleep:1,poop:1};
// one rule everywhere: a stamp = good, or it happened. coral = too much or too little.
const KEY={food:['On plan','Over 1,730'],sweet:['200 or less','Over 200'],sleep:['6 hours or more','Under 6 hours'],crave:['Had a craving'],period:['Period'],poop:['Went'],mood:['Mood you logged'],move:['Worked out or 10k steps']};
// what the number under each stamp means, and the goal it is compared with
const GOAL={food:'goal 1,730',sweet:'goal 200',sleep:'goal 6h+'};
const NUM={period:'Ovulation and fertile days are estimates.',food:'Each number is the calories you ate that day. Your goal is 1,730. Up to 60 over is still on plan.',sweet:'Each number is the sweets calories you ate that day. Your goal is 200 or less.',sleep:'Hours you slept the night before. Your goal is 6 or more.'};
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
// today gets its food and sweets seals only after Done Eating; until then just the number so far
const going=k=>k===S().key(S().today())&&H(k).closed!=='1';
// [state, word]: yes = stamp, up / down = coral arrow, no = word only
function mark(t,k,per){const h=H(k);
if(t==='food'){const c=cal(k);return c==null?null:[c>OVER?'up':going(k)?'no':'yes',n0(c)]}
if(t==='sweet'){if(!has(k)||S().isSpecialDay(k))return null;const c=sweet(k);return [c>200?'up':going(k)?'no':'yes',n0(c)]}
if(t==='sleep')return h.sleep?[+h.sleep>=6?'yes':'down',SL[h.sleep]+'h']:null;
if(t==='crave'){const c=crv(k);return c.length?['yes',c.length>1?'both':c[0]]:h.crave?['no','none']:null}
if(t==='period')return per.map.has(k)?['yes','day '+per.map.get(k)]:per.ov.has(k)?['ov','ovulate']:per.fe.has(k)?['fe','fertile']:null;
if(t==='poop')return h.bm?h.bm==='0'?['no','none']:['yes',h.bme?h.bme==='hard'?'hard':'soft':'went']:null;
if(t==='mood'){const m=h.mood||[],l=m.find(x=>LOW[x])||m[0];return l?['yes',l==='energetic'?'energy':LOW[l]||l]:null}
if(t==='move'){const p=(h.ptx||(h.pt?[h.pt]:[])).filter(x=>x!=='none'),k10=h.steps==='y';return p.length||k10?['yes',k10?'10k':{run:'run',circuit:'cardio',str:'lift'}[p[0]]||p[0]]:null}
return null}
const ARW={up:'M12 18V7M7 11.5l5-5 5 5',down:'M12 6v11M7 12.5l5 5 5-5'};
const pic=(t,r)=>!r?'<i class="pt0"></i>':r[0]==='yes'?seal(t,'pt'):ARW[r[0]]?`<i class="pt bad"><svg viewBox="0 0 24 24"><path d="${ARW[r[0]]}"/></svg></i>`:r[0]==='ov'?seal('ovulate','pt'):r[0]==='fe'?seal('fertile','pt'):'<i class="pt0"></i>';
const legend=(t)=>`<div class="lg"><span>${seal(t,'')}${KEY[t][0]}</span>${KEY[t][1]?`<span>${pic(t,[t==='sleep'?'down':'up'])}${KEY[t][1]}</span>`:''}${t==='period'?`<span>${seal('ovulate','')}Ovulation</span><span>${seal('fertile','')}Fertile</span>`:''}</div>`;
function drawCal(per){const tk=S().key(S().today()),sw=`<div class="seg"><button data-v="week" aria-pressed="${V==='week'}">Week</button><button data-v="month" aria-pressed="${V==='month'}">Month</button></div>`;
if(V==='week'){const end=add(tk,WK*7),d=[];for(let i=6;i>=0;i--)d.push(add(end,-i));
$('cal').innerHTML=sw+`<div class="cnav"><button data-w="-1" aria-label="Previous week">‹</button><b>${WK?md(d[0])+' – '+md(d[6]):'Last 7 days'}</b><button data-w="1" aria-label="Next week"${WK>=0?' disabled':''}>›</button></div>
<div class="wg"><span></span>${d.map(k=>`<button class="wd0${k===tk?' td':''}${k===SEL?' sel':''}" data-cd="${k}">${'SMTWTFS'[D(k).getDay()]}<b>${D(k).getDate()}</b></button>`).join('')}${TOP.map(([t,n])=>`<button class="wn${GRP[t]?' g':''}" data-tg="${t}">${n}${GOAL[t]?`<small>${GOAL[t]}</small>`:''}</button>${d.map(k=>{const r=mark(t,k,per);return `<span class="wc${GRP[t]?' g':''}${r&&ARW[r[0]]?' b':''}">${pic(t,r)}${r&&!(t==='period'&&r[0]==='no')?`<small>${r[1].replace(/^([<\d–-]+\+?)h$/,'$1').replace('day ','day')}</small>`:''}</span>`}).join('')}`).join('')}</div>
<div class="lg"><span>${seal('food','')}Good or done</span><span>${pic('food',['up'])}Too much</span><span>${pic('food',['down'])}Too little</span></div>${SEL?detail(per):''}`;return}
if(!M){const c=S().cur;M=new Date(c.getFullYear(),c.getMonth(),1,12)}
const y=M.getFullYear(),m=M.getMonth(),nd=new Date(y,m+1,0).getDate(),off=new Date(y,m,1).getDay();
const c='<i class="cd e"></i>'.repeat(off)+Array.from({length:nd},(_,i)=>{const k=S().key(new Date(y,m,i+1,12)),r=mark(ON,k,per);return `<button class="cd${r?' has':''}${r&&ARW[r[0]]?' b':''}${k===tk?' td':''}${k===SEL?' sel':''}" data-cd="${k}"><b>${i+1}</b>${pic(ON,r)}<span class="wd">${r?r[1]:''}</span></button>`}).join('');
$('cal').innerHTML=sw+`<div class="tg">${TOP.map(([t,n])=>`<button data-tg="${t}" aria-pressed="${ON===t}">${seal(t,'')}<span>${n}</span></button>`).join('')}</div>
<div class="cnav"><button data-cm="-1" aria-label="Previous month">‹</button><b>${M.toLocaleDateString([],{month:'long',year:'numeric'})}</b><button data-cm="1" aria-label="Next month">›</button></div>${legend(ON)}${ON==='period'?`<p class="nt nk">${ln(NUM[ON])}</p>`:''}
<div class="cgrid">${[...'SMTWTFS'].map(w=>`<div class="cw">${w}</div>`).join('')}${c}</div>${SEL?detail(per):''}`}
function detail(per){const h=H(SEL),c=cal(SEL),R=[],MO=moods(),pt=(h.ptx||(h.pt?[h.pt]:[])).map(x=>({run:'Run',circuit:'Cardio',str:'Strength',none:'Rest'})[x]);
if(has(SEL))R.push(['food',c!=null?c>1730&&c<=OVER?n0(c)+' cal <small>on plan, goal 1,730</small>':vs(c,1730):'Ate out']);if(c!=null)R.push(['sweet',vs(sweet(SEL),200)]);
if(h.sleep)R.push(['sleep',SL[h.sleep]+' h <small>the night before</small>']);
const cr=[crv(SEL).join(' + ')||((h.crave||[]).includes('none')?'no craving':''),h.craveLv==='2'?'strong':'',{2:'hungry',3:'starving'}[h.hunger]||''].filter(Boolean).join(' · ');if(cr)R.push(['crave',cr]);
if(per.map.has(SEL))R.push(['period','Day '+per.map.get(SEL)]);
if(h.bm)R.push(['poop',h.bm==='0'?'None':(h.bm==='2'?'2 or more times':'Once')+(h.bme?h.bme==='hard'?', hard':', soft':'')]);
const mo=(h.mood||[]).map(x=>MO[x]||x).join(' ');if(mo)R.push(['mood',mo]);
const mv=pt.concat(h.steps==='y'?['10k+ steps']:[]).join(' · ');if(mv)R.push(['move',mv]);
return `<div class="cdet"><div class="cdh"><b>${D(SEL).toLocaleDateString([],{weekday:'short',month:'short',day:'numeric'})}</b><button class="cgo" data-cgo="${SEL}">Open day</button></div>${R.sort((a,b)=>TOP.findIndex(x=>x[0]===a[0])-TOP.findIndex(x=>x[0]===b[0])).map(([t,x])=>`<div class="kv"><span>${seal(t)}${TOP.find(a=>a[0]===t)[1]}</span><b>${x}</b></div>`).join('')||'<p class="nt">Nothing logged</p>'}</div>`}
// one plain tip per topic
const DO={food:'Eat protein first at every meal. It keeps you full longer.',sweet:'Meal first, then one treat.',crave:'Eat real food first. Still want it? Walk 10 minutes, then decide.',sleep:'After a short night you get hungrier. Eat protein first that day.',move:'Walk 10 minutes after lunch.',poop:'Drink a glass of water with every meal. Eat 2 kiwis or a few prunes each day.',period:'Show these dates to your doctor.',mood:'Moody or stressed? Walk 10 minutes before you eat.'};
// each sentence on its own line
const ln=s=>s.replace(/([.?!]) (?=[A-Z])/g,'$1<br>');
const study=t=>`<p class="do">${ln(DO[t])}</p>`;
const kv=(a,b)=>`<div class="kv"><span>${a}</span><b>${b}</b></div>`;
function cards(per){const tk=S().key(S().today()),K=Object.keys(S().days).filter(k=>ISO.test(k)&&k<=tk).sort();
const L14=[];for(let i=0;i<14;i++)L14.push(add(tk,-i));
const dn=K.filter(k=>k<tk&&cal(k)!=null&&S().isDoneDay(k)),avg=a=>a.reduce((x,k)=>x+cal(k),0)/a.length;
// two kinds of days side by side, for things that usually go together. Shown only with 3+ days of each and a real difference
const two=(title,f,a,g,b,val,unit,min)=>{const A=dn.filter(f),B=dn.filter(g),m=L=>Math.round(L.reduce((x,k)=>x+val(k),0)/L.length);if(A.length<3||B.length<3||Math.abs(m(A)-m(B))<min)return '';const r=(l,L)=>kv(`${l} <small>${L.length} days</small>`,n0(m(L))+unit);return hd(title)+r(a,A)+r(b,B)};
const short=k=>H(k).sleep&&+H(k).sleep<6,long=k=>+H(k).sleep>=6,wk=k=>H(k).pt&&H(k).pt!=='none',low=k=>(H(k).mood||[]).some(x=>LOW[x])||H(k).stress==='3',okm=k=>(H(k).mood||[]).length>0&&!low(k);
const best=f=>{let b=0,r=0;if(!K.length)return 0;for(let k=K[0];k<=tk;k=add(k,1)){r=f(k)?r+1:0;if(r>b)b=r}return b};
const hd=t=>`<h4>${t}</h4>`,of=(a,b,w='days')=>`${a} of ${b} ${w}`,dy=n=>n+(n===1?' day':' days'),D14=`${md(add(tk,-13))} to today`;
// each topic: [when, rows]. Numbers first, then what it goes together with
const span=d=>`${md(d[0])} to ${md(d[d.length-1])}`,top=(d,t,n)=>{const F=S().F,c={};d.forEach(k=>(S().days[k].items||[]).forEach(e=>{if(F[e.f]&&(!t||F[e.f][2]===t))c[e.f]=(c[e.f]||0)+S().fcal(e.f,e.n)}));return Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,n).map(([f,v])=>kv(F[f][0].replace(/[,(].*$/,'').trim(),n0(v)+' cal')).join('')};
const X={
food(){const d=dn.slice(-14);if(!d.length)return ['',''];return [span(d),kv('Average a day',n0(avg(d))+' cal')+kv('Goal','1,730 cal')+kv('Days over goal',of(d.filter(k=>cal(k)>OVER).length,d.length))+two('Total eaten on days with',k=>sweet(k)>200,'Sweets over 200',k=>sweet(k)<=200,'Sweets 200 or less',cal,' cal a day',100)+hd('Most calories, 2-week total')+top(d,'',5)]},
sweet(){const d=dn.slice(-14);if(!d.length)return ['',''];return [span(d),kv('Average a day',n0(d.reduce((x,k)=>x+sweet(k),0)/d.length)+' cal')+kv('Goal','200 cal or less')+kv('Days over goal',of(d.filter(k=>sweet(k)>200).length,d.length))+two('Sweets eaten after sleeping',short,'Under 6 hours',long,'6 hours or more',sweet,' cal a day',50)+hd('Top sweets, 2-week total')+top(d,'S',5)]},
crave(){const n=L14.filter(k=>crv(k).length),c=t=>n.filter(k=>crv(k).includes(t)).length;return [D14,kv('Sweet cravings',dy(c('sweet')))+kv('Salty cravings',dy(c('salty')))+kv('Very hungry',dy(L14.filter(k=>H(k).hunger==='3').length))+two('Sweets eaten on days you',k=>crv(k).includes('sweet'),'Craved sweets',k=>!crv(k).includes('sweet'),'Did not',sweet,' cal a day',50)+two('Total eaten on days you',k=>crv(k).length,'Had a craving',k=>!crv(k).length,'Did not',cal,' cal a day',100)]},
sleep(){const n=L14.filter(k=>H(k).sleep);return [D14,n.length?kv('6 hours or more',of(n.filter(long).length,n.length,'nights'))+kv('Under 6 hours',of(n.filter(short).length,n.length,'nights'))+two('Total eaten after sleeping',short,'Under 6 hours',long,'6 hours or more',cal,' cal a day',100)+two('Sweets eaten after sleeping',short,'Under 6 hours',long,'6 hours or more',sweet,' cal a day',50):'']},
move(){const n=L14.filter(k=>H(k).pt);return [D14,kv('Worked out',dy(n.filter(wk).length))+kv('Walked 10,000 steps',dy(L14.filter(k=>H(k).steps==='y').length))+two('Total eaten',wk,'Workout days',k=>H(k).pt==='none','Rest days',cal,' cal a day',100)]},
poop(){const n=L14.filter(k=>H(k).bm),w=n.filter(k=>H(k).bm!=='0'),f=dn.slice(-14),fb=k=>S().fiberOf(S().days[k]);return [D14,n.length?kv('Days you went',of(w.length,n.length))+kv('Hard',dy(w.filter(k=>H(k).bme==='hard').length))+kv('Soft',dy(w.filter(k=>H(k).bme==='easy').length))+(f.length?hd('Fiber')+kv('Average a day',Math.round(f.reduce((x,k)=>x+fb(k),0)/f.length)+' g')+kv('Goal','25 g or more'):'')+two('Fiber eaten',k=>H(k).bme==='easy','Soft days',k=>H(k).bme==='hard'||H(k).bm==='0','Hard or none',fb,' g a day',3):'']},
period(){const P=per.P,l=P[P.length-1];if(!l)return ['',''];const on=!l.ended&&diff(l.e,tk)<=1,since=diff(l.s,tk)+1,len=p=>diff(p.s,p.e)+1;
return [on?`Day ${since} of your period`:`Last period ended ${md(l.e)}`,hd('Your periods')+P.slice(-6).reverse().map(p=>kv(md(p.s)+' to '+(p.ended?md(p.e):'now'),dy(len(p)))).join('')+(P.length>1?kv('From one start to the next',diff(P[P.length-2].s,l.s)+' days'):'')+hd('Ovulation, estimated')+kv('Last one','around '+md(add(l.s,-14)))+kv('Next one','around '+md(per.next))+'<p class="nt">Your cycle is irregular, so these can be off by weeks.<br>Don’t use them for birth control.</p>']},
mood(){const c={},MO=moods();L14.forEach(k=>(H(k).mood||[]).forEach(x=>c[x]=(c[x]||0)+1));L14.forEach(k=>{if(H(k).stress==='3'&&!(H(k).mood||[]).includes('stressed'))c.stressed=(c.stressed||0)+1});return [D14,Object.entries(c).sort((a,b)=>b[1]-a[1]).map(([m,n])=>kv(MO[m]||m,dy(n))).join('')+two('Sweets eaten',low,'Low or stressed days',okm,'Good days',sweet,' cal a day',50)+two('Total eaten',low,'Low or stressed days',okm,'Good days',cal,' cal a day',100)]}};
$('topics').innerHTML=V==='week'?`<div class="card7"><h3 class="ct">One thing to work on</h3><div class="tp sm">${seal('sweet','')}<div><b>Meal first,<br>then one treat</b></div></div></div>`:(()=>{const n=TOP.find(t=>t[0]===ON)[1].toLowerCase(),[a,d]=X[ON]();return `<div class="card7"><div class="tp th">${seal(ON,'')}<div><h3 class="ct">Your ${n}</h3>${a?`<small>${a}</small>`:''}</div></div>${d||'<p class="nt">Nothing logged yet.</p>'}${hd('What helps')}${study(ON)}</div>`})()}
function draw(){document.body.classList.toggle('calmonth',V==='month');if(!$('cal')||!S())return;const per=periods();drawCal(per);cards(per)}
// some phones keep showing bits of the old screen after a switch: go to the top first, then make the phone redraw everything
const fresh=()=>{const r=document.documentElement.style;r.opacity='.999';requestAnimationFrame(()=>requestAnimationFrame(()=>{r.opacity=''}))};
function tab(t){scrollTo(0,0);document.body.dataset.tab=t;document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-current',b.dataset.tab===t?'page':'false'));const w=$('wt'),ms=document.querySelector('section[aria-label="Meals"]');if(t==='cal'){$('calsec').after(w);w.after($('badges'));draw()}else ms.before(w);scrollTo(0,0);fresh()}
let tm=null;const sched=()=>{clearTimeout(tm);tm=setTimeout(()=>{try{draw()}catch(e){console.error(e)}},80)};
// tapping anywhere outside an open check-in closes it
document.addEventListener('click',e=>{if(!window.HOPEN||!e.target.closest||e.target.closest('#hab .hg'))return;window.HOPEN=null;document.querySelectorAll('#hab .hg.open').forEach(g=>{g.classList.remove('open');g.firstElementChild.setAttribute('aria-expanded',false)})},true);
// a check-in closes by itself once its last question is answered. Mood and workouts can have several answers, so they stay open.
// Runs before the main handler saves and redraws. Undoing an answer never closes it.
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#hab [data-h]');if(!b||b.getAttribute('aria-pressed')==='true')return;const f=b.dataset.h,v=b.dataset.v,h=(S().days[S().key(S().cur)]||{}).h||{},cr=h.crave||[],real=cr.some(x=>x!=='none');
const done=f==='sleep'||f==='period'||f==='bme'||(f==='bm'&&(v==='0'||!!h.bme))||(f==='crave'&&v==='none'&&!!h.hunger)||(f==='craveLv'&&!!h.hunger)||(f==='hunger'&&cr.length>0&&(!real||!!h.craveLv))||(f==='steps'&&!!h.pt);if(done)window.HOPEN=null},true);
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
