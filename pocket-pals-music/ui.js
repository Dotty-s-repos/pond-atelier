'use strict';
const a=document.getElementById('audio'),pals=document.getElementById('pals'),cues=document.getElementById('cues'),now=document.getElementById('now');
const labels=['Rillcap','Cupwinkle','Wickflutter','Siltseed','Together · E minor','D major','C major','Home to E'];
const sounds=['Droplet pluck','Ceramic steps','Lantern bell','Boots and breeze'];
const frame=t=>Math.max(0,Math.min(7,Math.floor((Number.isFinite(t)?t:0)/2)));
pals.innerHTML=labels.slice(0,4).map((n,i)=>'<div class="pal" data-pal="'+i+'"><img alt="" src="'+SPRITES[i]+'"><b>'+n+'</b><small>'+sounds[i]+'</small></div>').join('');
cues.innerHTML=labels.map((n,i)=>'<button data-cue="'+i+'" aria-pressed="false">'+n+'<small>0:'+String(i*2).padStart(2,'0')+'</small></button>').join('');
function update(){
 const t=a.currentTime, i=frame(t);
 const s=String(Math.floor(t)||0).padStart(2,'0');
 now.textContent='0:'+s+' · '+labels[i]+(a.ended?' · Finished':'');
 for(const el of pals.querySelectorAll('[data-pal]'))el.classList.toggle('active',i>=4||Number(el.dataset.pal)===i);
 for(const el of cues.querySelectorAll('[data-cue]'))el.setAttribute('aria-pressed',String(Number(el.dataset.cue)===i));
}
cues.addEventListener('click',e=>{const el=e.target.closest('[data-cue]');if(!el)return;const i=Number(el.dataset.cue);if(Number.isInteger(i)&&i>=0&&i<8){a.currentTime=i*2;update();}});
for(const ev of ['timeupdate','seeked','ended','loadedmetadata','play','pause'])a.addEventListener(ev,update);
update();
