(function(){
'use strict';
let state={...Wick.base};
const field=document.getElementById('field'),art=document.getElementById('art'),readout=document.getElementById('readout');
const controls=Array.from(document.querySelectorAll('[data-action]'));
function draw(){
 art.innerHTML=Wick.render(state);
 readout.textContent=Wick.describe(state);
 for(const e of controls){let a=e.dataset.action;const blocked=(a==='up'&&state.el===60)||(a==='down'&&state.el===0)||(a==='in'&&state.zoom===150)||(a==='out'&&state.zoom===70);e.setAttribute('aria-disabled',String(blocked))}
}
function act(a){const n=Wick.next(state,a);if(n.az!==state.az||n.el!==state.el||n.zoom!==state.zoom){state=n;draw()}}
for(const b of controls)b.addEventListener('click',()=>act(b.dataset.action));
field.addEventListener('keydown',e=>{if(e.target!==field)return;const a=Wick.keyAction(e);if(a){e.preventDefault();act(a)}});
draw();
})();
