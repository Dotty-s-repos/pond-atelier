'use strict';
const $=x=>document.getElementById(x);
let g=EXAMPLE.grid.slice(),photo=EXAMPLE.solution.slice(),designHistory=[],playHistory=[],playing=false,current=null,attempt=[-1,-1,-1,-1],selected=0,brush=0,painting=false,printed=null,reveal=false;
const glyphs=['≈','◆','❧','▱','✦'];
const st=()=>playing?attempt:photo, grid=()=>playing?current.grid:g;
const setStatus=s=>$('status').textContent=s;
function invalidate(){printed=null;$('json').value='';}
function render(){
 const map=grid(),p=st(),r=playing?current.rows:tally(p,0),c=playing?current.cols:tally(p,1),ar=tally(p,0),ac=tally(p,1);
 $('designTab').setAttribute('aria-pressed',String(!playing));$('playTab').setAttribute('aria-pressed',String(playing));$('playTab').disabled=!current;
 $('brushPanel').classList.toggle('hide',playing);$('brushMode').setAttribute('aria-pressed',String(painting));$('palMode').setAttribute('aria-pressed',String(!painting));
 $('modeTitle').textContent=playing?'Rebuild postcard':'Design photo';$('hint').textContent=playing?'Choose a pal and square. Match all the printed totals and spatial clues.':'Choose a brush or a pal. Paint terrain, then place all four pals on compatible squares.';
 $('brushes').innerHTML=terrain.map((n,i)=>'<button data-brush="'+i+'" aria-pressed="'+(painting&&brush===i)+'">'+glyphs[i]+' '+n+'</button>').join('');
 $('pals').innerHTML=palNames.map((n,i)=>'<button data-pal="'+i+'" aria-pressed="'+((playing||!painting)&&selected===i)+'"><img alt="" src="'+SPRITES[i]+'"><span><b>'+n+'</b><small>'+affinity[i].map(k=>terrain[k]).join(' / ')+' · '+(p[i]<0?'Tray':coord(p[i]))+'</small></span></button>').join('');
 let board='<div class="target">N ↑</div>'+c.map((v,i)=>'<div class="target">'+String.fromCharCode(65+i)+'<b>'+(playing?ac[i]+'/':'')+v+'</b></div>').join('');
 for(let y=0;y<4;y++){board+='<div class="target">'+(y+1)+'<b>'+(playing?ar[y]+'/':'')+r[y]+'</b></div>';for(let x=0;x<4;x++){
  const n=y*4+x,k=map[n],i=p.indexOf(n);board+='<button data-cell="'+n+'" class="tile t'+k+'" aria-label="'+coord(n)+', '+terrain[k]+', '+(i<0?'empty':palNames[i])+'"><span class="coord">'+coord(n)+'</span><span class="glyph" aria-hidden="true">'+glyphs[k]+'</span>'+(i<0?'':'<img alt="" src="'+SPRITES[i]+'">')+'<span class="name">'+(i<0?terrain[k]:palNames[i])+'</span></button>';
 }}
 $('board').innerHTML=board;
 $('undo').disabled=!(playing?playHistory:designHistory).length;$('return').disabled=p[selected]<0;$('print').disabled=playing||photo.includes(-1);$('play').disabled=playing||!printed||printed.remaining!==1;$('check').classList.toggle('hide',!playing);$('revealCount').classList.toggle('hide',!playing);$('revealCount').setAttribute('aria-pressed',String(reveal));
 const card=playing?current:printed?.card;
 $('proof').textContent=playing?'Reconstruct the photo from these clues.':!printed?(photo.includes(-1)?'Place all four pals before printing.':'Ready to find minimum clues.'):printed.minimum===null?'No distinguishing clue set in this language.':printed.base+' possible photos before named clues. '+printed.minimum+' named clues suffice; '+printed.remaining+' possibility remains.';
 $('clues').innerHTML=(card?.clues||[]).map(c=>'<li>'+textClue(c)+'</li>').join('');
 const count=playing&&reveal?solutions(current,p).length:null;$('count').textContent=count===null?'':count===1?'1 compatible photo remains.':count+' compatible photos remain.';
}
const focus=(kind,i)=>document.querySelector('[data-'+kind+'="'+i+'"]')?.focus();
function snapshot(){designHistory.push({g:g.slice(),photo:photo.slice()});}
function move(n){
 if(!playing&&painting&&n>=0){
  const q=paint(g,photo,n,brush);if(!q){setStatus('Return that pal first; the new terrain would not suit it.');return;}
  if(same(q,g)){setStatus('Already painted that terrain.');return;}
  snapshot();g=q;invalidate();setStatus(coord(n)+' painted '+terrain[brush]+'.');
 }else{
  const q=place({grid:grid()},st(),selected,n);if(!q){setStatus('That square is occupied or does not suit '+palNames[selected]+'.');return;}
  if(same(q,st()))return;
  if(playing){playHistory.push(attempt.slice());attempt=q;}else{snapshot();photo=q;invalidate();}
  setStatus(playing&&won(current,attempt)?'Postcard solved!':n<0?palNames[selected]+' returned to the tray.':palNames[selected]+' placed at '+coord(n)+'.');
 }
 render();n>=0?focus('cell',n):focus('pal',selected);
}
function start(c){current=c;playing=true;attempt=[-1,-1,-1,-1];playHistory=[];reveal=false;setStatus('Rebuild the photograph.');render();}
$('brushes').addEventListener('click',e=>{const b=e.target.closest('[data-brush]');if(!b)return;brush=+b.dataset.brush;painting=true;render();focus('brush',brush);});
$('pals').addEventListener('click',e=>{const b=e.target.closest('[data-pal]');if(!b)return;selected=+b.dataset.pal;painting=false;render();focus('pal',selected);});
$('board').addEventListener('click',e=>{const b=e.target.closest('[data-cell]');if(b)move(+b.dataset.cell);});
$('board').addEventListener('keydown',e=>{const b=e.target.closest('[data-cell]');if(!b)return;const n=+b.dataset.cell;let q=({ArrowUp:n-4,ArrowDown:n+4,ArrowLeft:n%4?n-1:n,ArrowRight:n%4===3?n:n+1})[e.key];if(q!==undefined){e.preventDefault();if(q>=0&&q<16)focus('cell',q);}});
$('brushMode').onclick=()=>{painting=true;render();};$('palMode').onclick=()=>{painting=false;render();};
$('return').onclick=()=>move(-1);
$('clear').onclick=()=>{if(playing){playHistory.push(attempt.slice());attempt=[-1,-1,-1,-1];}else{snapshot();photo=[-1,-1,-1,-1];invalidate();}setStatus('Pals returned to tray.');render();};
$('undo').onclick=()=>{if(playing){if(playHistory.length)attempt=playHistory.pop();}else if(designHistory.length){let s=designHistory.pop();g=s.g;photo=s.photo;invalidate();}setStatus('Last change undone.');render();if($('undo').disabled)focus('pal',selected);};
$('print').onclick=()=>{if(playing)return;printed=minimize(g,photo);if(!printed)return;$('json').value=printed.remaining===1?JSON.stringify(printed.card,null,2):'';setStatus(printed.minimum===null?'The photo is ambiguous.':'Minimum clue set printed.');render();};
$('play').onclick=()=>{if(printed?.remaining===1)start(printed.card);};
$('example').onclick=()=>{playing=false;g=EXAMPLE.grid.slice();photo=EXAMPLE.solution.slice();designHistory=[];painting=false;invalidate();setStatus('Example loaded. Find its minimum clues.');render();};
$('designTab').onclick=()=>{playing=false;setStatus('Back to your photograph.');render();};
$('playTab').onclick=()=>{if(current){playing=true;setStatus('Back to the play tray.');render();}};
$('import').onclick=()=>{const r=parseCard($('json').value);if(r.error){setStatus(r.error);return;}start(r.card);};
$('check').onclick=()=>{setStatus(won(current,attempt)?'Postcard solved!':attempt.includes(-1)?'Some pals are not placed.':'Some counts or clues disagree.');};
$('revealCount').onclick=()=>{reveal=!reveal;render();};
render();
