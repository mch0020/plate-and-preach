
(function(){const sb=supabase.createClient('https://flmsdkrfbvriabhtcano.supabase.co','sb_publishable_Ad_2tMq5ziuYiDCPrVETcg_kzhwF7YN',{auth:{persistSession:true,autoRefreshToken:true}});
let ok;const ready=new Promise(r=>ok=r);window.__sb=sb;window.__sbReady=ready;
sb.auth.getSession().then(({data})=>{if(data.session)ok(data.session);else showLogin()});
function showLogin(){const go=()=>{const d=document.createElement('div');d.id='auth';d.innerHTML='<form><h1>Daily Plate</h1><input type="email" placeholder="Email" autocomplete="username" required><input type="password" placeholder="Password" autocomplete="current-password" required><button>Sign in</button><p></p></form>';document.body.appendChild(d);d.querySelector('form').onsubmit=async e=>{e.preventDefault();const [em,pw]=d.querySelectorAll('input');d.querySelector('p').textContent='Signing in…';const {data,error}=await sb.auth.signInWithPassword({email:em.value.trim(),password:pw.value});if(error){d.querySelector('p').textContent=error.message;return}d.remove();ok(data.session);location.reload()}};document.body?go():addEventListener('DOMContentLoaded',go)}
const id=p=>p.split('/').pop();
const DB={collection:()=>({get:async()=>{await ready;const {data,error}=await sb.from('plate_docs').select('id,data');if(error)throw error;return {docs:data.map(r=>({id:r.id,data:()=>r.data}))}}}),
doc:p=>({get:async()=>{await ready;const {data,error}=await sb.from('plate_docs').select('data').eq('id',id(p)).maybeSingle();if(error)throw error;return data?{exists:true,data:()=>data.data}:{exists:false,data:()=>undefined}},
set:async v=>{const s=await ready;const {error}=await sb.from('plate_docs').upsert({user_id:s.user.id,id:id(p),data:v,updated_at:new Date().toISOString()});if(error)throw error}})};
window.claude={use:async n=>n==='db'?DB:null};
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>r.update()));})();
