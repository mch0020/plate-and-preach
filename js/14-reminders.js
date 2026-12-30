(function(){
const VAPID='BPJriqkhlr68Xk35X1gU_jm9FZzpCN54zJyY_ng7O4R3CLuh9OA7qXDu4RtPBdiqg0Hs5yk1hsihPc_Pq6jC-Iw';
const LINES=['The food will always be there. Real food is the bigger reward.','A few chocolates are the only thing between me and feeling good.','Pick one, save the rest.','Later, not never.'];
const b64=s=>{const p='='.repeat((4-s.length%4)%4),r=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from([...r].map(c=>c.charCodeAt(0)))};
async function enable(btn){try{if(!('serviceWorker' in navigator)||!('PushManager' in window)){btn.textContent='This phone can\'t get reminders';return}const perm=await Notification.requestPermission();if(perm!=='granted'){btn.textContent='Reminders blocked. Allow notifications in Chrome settings';return}
const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(VAPID)});const se=await window.__sbReady;const j=sub.toJSON();const {error}=await window.__sb.from('plate_push_subs').upsert({user_id:se.user.id,endpoint:j.endpoint,sub:j});if(error)throw error;localStorage.setItem('dp-rem','1');paint()}catch(e){btn.textContent='Couldn\'t turn on: '+(e.message||e)}}
async function disable(){try{const reg=await navigator.serviceWorker.ready,sub=await reg.pushManager.getSubscription();if(sub){await window.__sb.from('plate_push_subs').delete().eq('endpoint',sub.endpoint);await sub.unsubscribe()}}catch(_){}localStorage.removeItem('dp-rem');paint()}
function paint(){let c=document.getElementById('remcard');if(!c){const hb=document.getElementById('hab');if(!hb)return;c=document.createElement('div');c.id='remcard';c.className='remcard';hb.after(c)}
const on=localStorage.getItem('dp-rem')==='1'&&typeof Notification!=='undefined'&&Notification.permission==='granted';
c.innerHTML=on?'<b>🔔 Reminders on</b><span>Weekdays 8:15, 11:25 and 4:55</span><button type="button" class="remoff">Turn off</button>':'<b>🔔 Reminders</b><span>Weekdays 8:15, 11:25, 4:55</span><button type="button" class="remon">Turn on</button>';
const a=c.querySelector('.remon');if(a)a.onclick=()=>{a.textContent='Turning on…';enable(a)};const o=c.querySelector('.remoff');if(o)o.onclick=disable}
// pause screen
function calLeft(){const b=document.querySelector('#cbar .cb1 b');return b?b.textContent.trim():''}
function pause(){if(document.getElementById('pause'))return;const line=LINES[Math.floor(Date.now()/36e5)%LINES.length];const d=document.createElement('div');d.id='pause';d.innerHTML='<div class="pbox"><small>Before you eat</small><h2>'+line+'</h2><p>'+(calLeft()?'You have <b>'+calLeft().replace(/\s+/g,' ')+'</b> today.':'')+'</p><button type="button" class="pgo">I\'m hungry. Show me what fits</button><button type="button" class="pok">I\'m okay</button></div>';document.body.appendChild(d);
d.querySelector('.pok').onclick=()=>d.remove();d.querySelector('.pgo').onclick=()=>{d.remove();const t=[...document.querySelectorAll('.qtog')].filter(x=>x.offsetParent).pop();if(t){t.scrollIntoView({block:'center'});setTimeout(()=>t.click(),200)}}}
const K='dp-last',GAP=2*36e5;function check(){const now=Date.now(),last=+localStorage.getItem(K)||now;const fromPush=/[?&]pause=1/.test(location.search);if(fromPush||now-last>GAP){setTimeout(pause,1200);if(fromPush)history.replaceState(null,'',location.pathname)}localStorage.setItem(K,now)}
// tell the server the app was opened, so the 10-minute repeat is skipped
let lastSeen=0;async function seen(){if(localStorage.getItem('dp-rem')!=='1'||Date.now()-lastSeen<6e4)return;lastSeen=Date.now();try{const se=await window.__sbReady;await window.__sb.from('plate_push_subs').update({seen_at:new Date().toISOString()}).eq('user_id',se.user.id)}catch(_){lastSeen=0}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){check();seen()}else localStorage.setItem(K,Date.now())});
['pointerdown','keydown'].forEach(ev=>document.addEventListener(ev,()=>localStorage.setItem(K,Date.now()),{passive:true,capture:true}));
addEventListener('load',()=>{paint();check();seen()});
})();