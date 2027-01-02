(function(){
const VAPID='BPJriqkhlr68Xk35X1gU_jm9FZzpCN54zJyY_ng7O4R3CLuh9OA7qXDu4RtPBdiqg0Hs5yk1hsihPc_Pq6jC-Iw';
const b64=s=>{const p='='.repeat((4-s.length%4)%4),r=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from([...r].map(c=>c.charCodeAt(0)))};
async function enable(btn){try{if(!('serviceWorker' in navigator)||!('PushManager' in window)){btn.textContent='This phone can\'t get reminders';return}const perm=await Notification.requestPermission();if(perm!=='granted'){btn.textContent='Reminders blocked. Allow notifications in Chrome settings';return}
const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(VAPID)});const se=await window.__sbReady;const j=sub.toJSON();const {error}=await window.__sb.from('plate_push_subs').upsert({user_id:se.user.id,endpoint:j.endpoint,sub:j});if(error)throw error;localStorage.setItem('dp-rem','1');paint()}catch(e){btn.textContent='Couldn\'t turn on: '+(e.message||e)}}
async function disable(){try{const reg=await navigator.serviceWorker.ready,sub=await reg.pushManager.getSubscription();if(sub){await window.__sb.from('plate_push_subs').delete().eq('endpoint',sub.endpoint);await sub.unsubscribe()}}catch(_){}localStorage.removeItem('dp-rem');paint()}
function paint(){let c=document.getElementById('remcard');if(!c){const hb=document.getElementById('hab');if(!hb)return;c=document.createElement('div');c.id='remcard';c.className='remcard';hb.after(c)}
const on=localStorage.getItem('dp-rem')==='1'&&typeof Notification!=='undefined'&&Notification.permission==='granted';
c.innerHTML=on?'<b>Reminders on</b><span>Weekdays 0700 · 1700</span><button type="button" class="remoff">Turn off</button>':'<b>Reminders</b><span>Weekdays 0700 · 1700</span><button type="button" class="remon">Turn on</button>';
const a=c.querySelector('.remon');if(a)a.onclick=()=>{a.textContent='Turning on…';enable(a)};const o=c.querySelector('.remoff');if(o)o.onclick=disable}
// today's numbers: sent to the server so the reminders can say them
function stat(){const S=window.SSA;if(!S)return null;const k=S.key(S.today()),d=S.days[k]||{},c=d.items||[],out=S.isSpecialDay(k),h=d.h||{};return {d:k,left:out?null:Math.round(1730-S.dayCal(d)),sweets:Math.round(c.reduce((a,x)=>a+(S.F[x.f]&&S.F[x.f][2]==='S'?S.fcal(x.f,x.n):0),0)),n:c.length,done:!!h.closed}}
let sent='';async function sendStat(){if(localStorage.getItem('dp-rem')!=='1')return;const s=stat();if(!s)return;const j=JSON.stringify(s);if(j===sent)return;try{const se=await window.__sbReady;const {error}=await window.__sb.from('plate_push_subs').update({stat:s}).eq('user_id',se.user.id);if(!error)sent=j}catch(_){}}
setInterval(()=>{if(document.visibilityState==='visible')sendStat()},4000);
// tell the server the app was opened, so the 10-minute repeat is skipped
let lastSeen=0;async function seen(){if(localStorage.getItem('dp-rem')!=='1'||Date.now()-lastSeen<6e4)return;lastSeen=Date.now();try{const se=await window.__sbReady;await window.__sb.from('plate_push_subs').update({seen_at:new Date().toISOString()}).eq('user_id',se.user.id)}catch(_){lastSeen=0}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){seen()}else{sendStat()}});
addEventListener('load',()=>{paint();seen()});
})();