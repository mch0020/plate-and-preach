// wax-seal badges for good days (see garden() in 03-app.js). Badges are never taken away.
(function(){
const BADGE=[5,10,20,30,50];
window.nextBadge=n=>{const b=BADGE.find(b=>b>n);return b?'Next badge at '+b:''};
window.newBadge=n=>BADGE.includes(n);
window.badgeRow=n=>`<div class="badges"><div class="w2top"><span class="w2lab">Badges</span><small>${n} good day${n===1?'':'s'}</small></div><div class="bdg">${BADGE.map(b=>`<div${n>=b?'':' class="off"'}><img src="icons/s/b${b}.svg" alt=""><b>${b}</b></div>`).join('')}</div>${nextBadge(n)?`<p class="bdn">${nextBadge(n)} good days</p>`:''}</div>`;
})();
