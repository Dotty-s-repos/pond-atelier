'use strict';
const $=id=>document.getElementById(id);
let cardIndex=0,who=0,alternate=false,showCount=false;
const states=CARDS.map(()=>({p:[-1,-1,-1,-1],history:[],done:false}));
const tileGlyph=['≈','◆','❧','▱','✦'];
const state=()=>states[cardIndex],card=()=>CARDS[cardIndex];
function img(i){return '<img alt="" width="48" height="48" src="'+SPRITES[i][alternate?1:0]+'">';}
function message(s){$('message').textContent=s;}
function update(){
 const c=card(),s=state(),p=s.p;
 $('title').textContent=c.title;
 $('clues').innerHTML=c.clues.map(cl=>'<li>'+textClue(cl)+'</li>').join('');
 $('cards').innerHTML=CARDS.map((o,i)=>'<button data-card="'+i+'" aria-pressed="'+(cardIndex===i)+'">'+(i+1)+'. '+o.title+(states[i].done?' ✓':'')+'</button>').join('');
 $('pals').innerHTML=palNames.map((name,i)=>'<button data-pal="'+i+'" aria-pressed="'+(who===i)+'">'+img(i)+'<span><b>'+name+'</b><small>'+affinity[i].map(k=>terrain[k]).join(' / ')+' · '+(p[i]<0?'Not placed':coord(p[i]))+'</small></span></button>').join('');
 const r=tally(p,0),t=tally(p,1);
 let board='<div class="corner">N ↑</div>'+c.cols.map((n,i)=>'<div class="target" aria-label="Column '+String.fromCharCode(65+i)+', '+t[i]+' of '+n+' pals">'+String.fromCharCode(65+i)+'<b>'+t[i]+'/'+n+'</b></div>').join('');
 for(let row=0;row<4;row++){
   board+='<div class="target" aria-label="Row '+(row+1)+', '+r[row]+' of '+c.rows[row]+' pals">'+(row+1)+'<b>'+r[row]+'/'+c.rows[row]+'</b></div>';
   for(let col=0;col<4;col++){const n=row*4+col,k=c.grid[n],occupant=p.indexOf(n),ready=affinity[who].includes(k);
   board+='<button class="tile t'+k+(ready?' compatible':'')+'" data-cell="'+n+'" aria-label="'+coord(n)+', '+terrain[k]+', '+(occupant<0?'empty':palNames[occupant])+', '+(ready?'suitable for ':'unsuitable for ')+palNames[who]+'"><span class="position">'+coord(n)+'</span><span class="glyph" aria-hidden="true">'+tileGlyph[k]+'</span>'+(occupant<0?'<span class="tile-name">'+terrain[k]+'</span>':img(occupant)+'<span class="tile-name">'+palNames[occupant]+'</span>')+'</button>';}
 }
 $('board').innerHTML=board;
 const count=showCount?solutions(c,p).length:null; $('count').textContent=!showCount?'Candidate count hidden.':count===1?'1 complete placement extends this board.':count+' complete placements extend this board.';
 $('countToggle').setAttribute('aria-pressed',String(showCount));$('palette').setAttribute('aria-pressed',String(alternate));
 $('undo').disabled=!s.history.length;$('return').disabled=p[who]<0;
 $('progress').textContent=p.filter(n=>n>=0).length+'/4 pals placed · '+states.filter(v=>v.done).length+'/3 postcards solved';
}
function focus(kind,index){document.querySelector('[data-'+kind+'="'+index+'"]')?.focus();}
function move(n){
 const s=state(),q=place(card(),s.p,who,n);
 if(!q){message(n<0?'Nothing to return.':s.p.some((x,i)=>i!==who&&x===n)?'That square already has a pal.':'That terrain does not suit '+palNames[who]+'.');return;}
 if(same(q,s.p)){message('Already there.');return;}
 s.history.push(s.p.slice());s.p=q;s.done=won(card(),q);
 message(s.done?'Postcard complete! Every trace agrees.':n<0?palNames[who]+' returned to the tray.':palNames[who]+' found '+coord(n)+'.');
 update();if(n>=0)focus('cell',n);else focus('pal',who);
}
$('cards').addEventListener('click',e=>{const b=e.target.closest('[data-card]');if(!b)return;cardIndex=+b.dataset.card;message('Read this postcard’s traces.');update();focus('card',cardIndex);});
$('pals').addEventListener('click',e=>{const b=e.target.closest('[data-pal]');if(!b)return;who=+b.dataset.pal;message(palNames[who]+' selected.');update();focus('pal',who);});
$('board').addEventListener('click',e=>{const b=e.target.closest('[data-cell]');if(b)move(+b.dataset.cell);});
$('board').addEventListener('keydown',e=>{const b=e.target.closest('[data-cell]');if(!b)return;const n=+b.dataset.cell;let q=({ArrowUp:n-4,ArrowDown:n+4,ArrowLeft:n%4?n-1:n,ArrowRight:n%4===3?n:n+1})[e.key];if(q!==undefined){e.preventDefault();if(q>=0&&q<16)focus('cell',q);}});
$('return').onclick=()=>move(-1);
$('undo').onclick=()=>{const s=state();if(!s.history.length)return;s.p=s.history.pop();s.done=won(card(),s.p);message('Last placement undone.');update();if($('undo').disabled)focus('pal',who);};
$('reset').onclick=()=>{const s=state();s.p=[-1,-1,-1,-1];s.history=[];s.done=false;message('This postcard is clear.');update();};
$('check').onclick=()=>{const s=state();message(won(card(),s.p)?'Postcard complete! Every trace agrees.':s.p.includes(-1)?'Some pals are still missing.':'One or more traces do not agree. Try the row totals and clue list.');};
$('countToggle').onclick=()=>{showCount=!showCount;update();};
$('palette').onclick=()=>{alternate=!alternate;update();};
update();
