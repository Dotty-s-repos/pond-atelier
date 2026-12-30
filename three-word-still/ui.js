'use strict';const $=id=>document.getElementById(id);
function update(n){
 n=Math.max(0,Math.min(100,Math.round(Number(n))));
 if(!Number.isFinite(n))return;
 $('wipe').value=String(n);
 $('dusk-image').style.clipPath='inset(0 '+(100-n)+'% 0 0)';
 $('line').style.left=n+'%';$('line').hidden=n===0||n===100;
 const active=n===0?'night':n===100?'dusk':'split';
 for(const k of ['dusk','split','night'])$(k).setAttribute('aria-pressed',String(k===active));
 $('status').textContent='Dusk '+n+'% · Night '+(100-n)+'%';
}
$('dusk').addEventListener('click',()=>update(100));$('split').addEventListener('click',()=>update(50));$('night').addEventListener('click',()=>update(0));$('wipe').addEventListener('input',()=>update($('wipe').value));update(50);
