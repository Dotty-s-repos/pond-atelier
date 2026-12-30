(function(){
'use strict';
const m=globalThis.PondShutter,a=globalThis.POND_ART;
const $=id=>document.getElementById(id);
const n=a.frames.length,rows=m.encode(a.frames),palette={...a.palette,'#':'#182a2d'};
let phase=0,all=false,timer=null;
const lanes=[...document.querySelectorAll('.swatch')];
function render(announce=true){
  $('phase').value=String(phase);
  $('position').textContent=(phase+1)+' / '+n;
  $('stripe-view').innerHTML=m.svg(all?rows:m.mask(rows,n,phase),palette,3,12);
  $('clean-view').innerHTML=m.svg(m.recover(rows,n,phase),palette,12,12);
  const title=a.labels[phase];
  $('strip-heading').textContent=all?'All four frames interleaved':'Behind the shutter';
  $('stripe-view').setAttribute('aria-label',all?'All striped lanes revealed':'Striped picture, lane '+String.fromCharCode(65+phase)+' revealed');
  $('strip-label').textContent=all?'All four lanes are visible; the slider still selects the clean preview.':'One visible lane out of every four.';
  $('clean-view').setAttribute('aria-label',title);
  $('pose-label').textContent=title;
  $('show').setAttribute('aria-pressed',String(all));
  $('show').textContent=all?'Hide extra stripes':'Show all stripes';
  lanes.forEach((e,i)=>e.classList.toggle('selected',all||i===phase));
  if(announce)$('announcement').textContent='Position '+(phase+1)+': '+title+(all?' All stripes visible.':'.');
}
function stop(){
  if(timer!==null){clearInterval(timer);timer=null;}
  $('play').textContent='Play';$('play').setAttribute('aria-pressed','false');
}
function move(delta,announce=true){phase=(phase+delta+n)%n;render(announce);}
$('prev').addEventListener('click',()=>{stop();move(-1);});
$('next').addEventListener('click',()=>{stop();move(1);});
$('phase').addEventListener('input',e=>{stop();phase=Number(e.target.value);render();});
$('show').addEventListener('click',()=>{stop();all=!all;render();});
$('play').addEventListener('click',()=>{
  if(timer!==null){stop();render();return;}
  all=false;render();
  $('play').textContent='Pause';$('play').setAttribute('aria-pressed','true');
  // Never auto-start. Live region is quiet during playback.
  timer=setInterval(()=>move(1,false),650);
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
function download(name,svg){
  const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
  const link=document.createElement('a');link.href=url;link.download=name;document.body.appendChild(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
$('save-strip').addEventListener('click',()=>download('pond-shutter-composite.svg',m.svg(rows,palette,3,12)));
$('save-frame').addEventListener('click',()=>download('pond-shutter-frame-'+(phase+1)+'.svg',m.svg(m.recover(rows,n,phase),palette,12,12)));
render();
})();
