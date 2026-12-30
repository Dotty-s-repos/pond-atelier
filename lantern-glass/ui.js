'use strict';
const $=id=>document.getElementById(id),n=7,j=Lantern.journal(n),letters='ABCDEFG';
const modes={single:'Single-square',mirror:'Left-right mirror',quarter:'Quarter-turn',eight:'Eight-way'};
const palette=['#e9ece1','#e8b45c','#207b76'],labels=['C','A','T'];
let active=24,notice='Ready to paint.';
function name(i){const [r,c]=Lantern.coord(n,i);return letters[c]+(r+1)}
function state(){return {b:j.board,mode:$('mode').value,color:Number($('color').value)}}
function render(){
 const {b,mode,color}=state(),v=Lantern.paint(b,n,active,mode,color);
 const [r,c]=Lantern.coord(n,active);$('column').value=letters[c];$('row').value=String(r+1);
 for(let i=0;i<n*n;i++){
  const x=$('cell'+i);
  x.tabIndex=i===active?0:-1;
  x.textContent=labels[b[i]];x.setAttribute('data-color',Lantern.colors[b[i]]);
  x.setAttribute('data-target',String(v.targets.includes(i)));
  x.setAttribute('aria-label',name(i)+', '+Lantern.colors[b[i]]);
 }
 $('selection').textContent='Selected '+name(active)+' · '+Lantern.colors[b[active]]+' glass.';
 $('targets').textContent='Paint '+Lantern.colors[color]+' to '+v.targets.map(name).join(', ')+'.';
 $('matching').textContent=v.changed.length+' of '+v.targets.length+' panes would change.';
 $('event').textContent=notice;
 ['clearCount','amberCount','tealCount'].forEach((x,i)=>$(x).textContent=Lantern.counts(b)[i]);
 $('symmetry').textContent='Window '+(Lantern.symmetry(b,n,mode)?'already matches':'does not yet match')+' '+modes[mode]+' symmetry.';
 const k=Lantern.classes(n,mode).length;
 $('possibilities').textContent=k+' independent pane groups · '+(3n**BigInt(k)).toLocaleString('en-US')+' possible symmetric windows.';
 $('undo').disabled=!j.undos;$('redo').disabled=!j.redos;$('clear').disabled=b.every(x=>x===0);
}
function select(i,focus=false){active=i;render();if(focus)$('cell'+i).focus()}
function paint(i){
 active=i;const {mode,color}=state();const v=j.paint(i,mode,color);
 notice=v.changed.length?'Painted '+v.changed.map(name).join(', ')+' '+Lantern.colors[color]+'.':'No change: selected panes already '+Lantern.colors[color]+'.';render();
}
function focusCell(){ $('cell'+active).focus() }
for(let i=0;i<n*n;i++){
 const x=$('cell'+i);
 x.addEventListener('focus',()=>select(i));
 x.addEventListener('click',()=>paint(i));
 x.addEventListener('keydown',e=>{
  let [r,c]=Lantern.coord(n,i),changed=true;
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  switch(e.key){case 'ArrowLeft':c=Math.max(0,c-1);break;case 'ArrowRight':c=Math.min(n-1,c+1);break;case 'ArrowUp':r=Math.max(0,r-1);break;case 'ArrowDown':r=Math.min(n-1,r+1);break;case 'Home':c=0;break;case 'End':c=n-1;break;default:changed=false}
  if(changed){e.preventDefault();select(Lantern.index(n,r,c),true)}
 });
}
for(const id of ['column','row'])$(id).addEventListener('change',()=>select((Number($('row').value)-1)*n+letters.indexOf($('column').value)));
$('paint').addEventListener('click',()=>paint(active));
for(const id of ['mode','color'])$(id).addEventListener('change',()=>{notice='Brush changed; window unchanged.';render()});
$('undo').addEventListener('click',()=>{if(j.undo()){notice='Undid one whole stroke.';render();if($('undo').disabled)focusCell()}});
$('redo').addEventListener('click',()=>{if(j.redo()){notice='Redid one whole stroke.';render();if($('redo').disabled)focusCell()}});
$('clear').addEventListener('click',()=>{if(j.clear()){notice='Cleared window in one undoable edit.';render();focusCell()}});
function drawFrame(b){
 let svg='<rect width="340" height="360" rx="15" fill="#1d3337"/><path d="M146 52V34Q146 12 170 12Q194 12 194 34V52" fill="none" stroke="#cb9958" stroke-width="8"/><path d="M65 90L105 52H235L275 90Z" fill="#ba8c4c" stroke="#5b4831" stroke-width="4"/><rect x="57" y="89" width="226" height="226" rx="8" fill="#a17d48" stroke="#382f2a" stroke-width="4"/>';
 for(let i=0;i<n*n;i++){const [r,c]=Lantern.coord(n,i);svg+='<rect x="'+(65+c*30)+'" y="'+(97+r*30)+'" width="30" height="30" rx="2" fill="'+palette[b[i]]+'" stroke="#273d39" stroke-width="2"/><path d="M'+(69+c*30)+' '+(104+r*30)+'l7 -4" stroke="#fff" stroke-opacity=".45" stroke-width="1.5"/>'}
 svg+='<path d="M57 315H283L300 331H40Z" fill="#ba8c4c" stroke="#574632" stroke-width="4"/><ellipse cx="170" cy="345" rx="93" ry="5" fill="#101f22"/>';
 $('lantern').innerHTML=svg;
 const [a,b2,c]=Lantern.counts(b);$('modal-summary').textContent='Window: '+a+' clear, '+b2+' amber and '+c+' teal panes. Return to edit any square.';
}
$('frame').addEventListener('click',()=>{drawFrame(j.board);$('modal').showModal();$('close').focus()});
$('close').addEventListener('click',()=>$('modal').close());
$('modal').addEventListener('close',()=>$('frame').focus());
render();
