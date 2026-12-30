(function(){
'use strict';
const G=Shadow,el=id=>document.getElementById(id),buttons=Array.from(document.querySelectorAll('[data-dir]')),status=el('status');
let index=0;const progress=G.cards.map(()=>({stage:0,bits:0}));
const s=()=>progress[index],card=()=>G.cards[index];
function mkGrid(grid,clue=null,material=false){return '<div class="grid" style="--cols:'+grid[0].length+'" aria-hidden="true">'+grid.flatMap((r,y)=>r.map((m,x)=>{
 const sample=clue&&clue.row===y&&clue.col===x,fill=sample?G.colors[clue.material]:m?(material?G.colors[m]:'#1c4a49'):'#f5f3e8';
 return '<span class="square'+(sample?' sample':'')+'" style="background:'+fill+'">'+(sample?'•':'')+'</span>'
})).join('')+'</div>'}
function rows(grid){return grid.map((r,i)=>'Row '+(i+1)+': '+r.map(v=>v?'■':'·').join('')+' — occupied columns '+(r.map((v,j)=>v?j+1:null).filter(Boolean).join(', ')||'none')).join('\n')}
function materialRows(grid){return grid.map((r,i)=>'Row '+(i+1)+': '+r.map((v,j)=>v?(j+1)+' '+G.material[v]:null).filter(Boolean).join('; ')).join('\n')}
function draw(){
 const c=card(),p=s(),clue=p.stage>0?c.clue:null;
 el('card').textContent='Card '+(index+1)+' / '+G.cards.length;
 el('phase').textContent=p.stage===0?'1 · Match the shadow':p.stage===1?'2 · Match the material swatch':'Solved · '+G.directions[c.dir];
 el('board').innerHTML=mkGrid(c.grid,clue);
 el('rowtext').textContent=rows(c.grid);
 el('clue').textContent=clue?'Swatch: row '+(clue.row+1)+', column '+(clue.col+1)+' is '+G.material[clue.material]+'.':'The material is covered. Select every direction still possible.';
 buttons.forEach((b,i)=>{b.setAttribute('aria-pressed',String(Boolean(p.bits&(1<<i))));b.setAttribute('aria-disabled',String(p.stage===2))});
 el('check').setAttribute('aria-disabled',String(p.stage===2));
 el('progress').textContent=progress.filter(x=>x.stage===2).length+' / '+progress.length+' cards solved';
}
function message(t){status.textContent=t}
function check(){
 const p=s();if(p.stage===2){message('This card is already solved. Try another card or reset.');return}
 if(!G.matches(card(),p.stage===1,p.bits)){message('Not quite. Select every matching direction, and no others.');return}
 if(p.stage===0){p.stage=1;p.bits=0;draw();message('Correct. Two opposite directions fit this shadow. A single material swatch is now uncovered. Select the remaining possible direction.')}
 else{p.stage=2;draw();message('Correct. The swatch distinguishes the two opposite directions. Card solved.')}
}
buttons.forEach((b,i)=>b.addEventListener('click',()=>{if(s().stage===2)return;s().bits^=1<<i;draw();message('Selection updated. '+G.maskSet(s().bits).length+' direction(s) selected.')}));
el('check').addEventListener('click',check);
el('next').addEventListener('click',()=>{index=(index+1)%progress.length;draw();message('Opened card '+(index+1)+'.')});
el('previous').addEventListener('click',()=>{index=(index-1+progress.length)%progress.length;draw();message('Opened card '+(index+1)+'.')});
el('reset').addEventListener('click',()=>{progress[index]={stage:0,bits:0};draw();message('Current card reset. Other cards retained.')});
for(let i=0;i<G.views.length;i++){const v=G.views[i];el('ref'+i).innerHTML=mkGrid(v.normalized,null,true)+'<details><summary>Read material coordinates</summary><pre>'+materialRows(v.normalized)+'</pre></details>'}
draw();
})();
