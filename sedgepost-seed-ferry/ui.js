const $=id=>document.getElementById(id);
const glyph=['↑','→','↓','←'],words=['north','east','south','west'];
const levels=DATA.levels,sessions=levels.map(l=>({states:[start(l)],msg:'Ready on the water.',check:''}));let selected=0;
const room=()=>levels[selected],session=()=>sessions[selected],current=()=>session().states.at(-1);
const coord=(l,p)=>'R'+(Math.floor(p/l.grid[0].length)+1)+' C'+(p%l.grid[0].length+1);
const names={N:'↑ North',E:'→ East',S:'↓ South',W:'← West',Wait:'○ Wait'};
const actions={},tabs=[];
for(let i=0;i<levels.length;i++){let b=document.createElement('button');b.textContent=levels[i].title;b.addEventListener('click',()=>{selected=i;render()});$('rooms').append(b);tabs.push(b)}
for(let a of moves){const b=document.createElement('button'),h=document.createElement('strong'),desc=document.createElement('small');h.textContent=names[a];b.append(h,desc);b.addEventListener('click',()=>go(a));$('actions').append(b);actions[a]={b,desc}}
function description(l,s,a,p){
 if(!p)return finish(l,s)?'Delivered':'Blocked by bank or rock';
 const place=coord(l,p.mid),end=coord(l,p.after.p);
 let text=a==='Wait'?'Stay '+place:'Land '+place;
 if(p.dr>=0)text+=p.blocked?' · '+words[p.dr]+' drift blocked':' · drift '+glyph[p.dr]+' to '+end;
 if(!s.c&&p.after.c)text+=' · pick up seed';
 if(finish(l,p.after))text+=' · deliver';
 return text
}
function render(){
 const l=room(),ses=session(),s=current(),w=l.grid[0].length,h=l.grid.length;
 $('roomName').textContent=l.title;$('tide').textContent=s.t?'Ebb · reversed':'Flood · printed direction';$('cargo').textContent=finish(l,s)?'Seed delivered':s.c?'Seed aboard':'Find the seed';$('turns').textContent=(ses.states.length-1)+(ses.states.length===2?' stroke':' strokes');
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));
 let board=$('board');board.replaceChildren();board.style.gridTemplateColumns='repeat('+w+', minmax(0,1fr))';let map=[];
 for(let y=0;y<h;y++){let row=[];for(let x=0;x<w;x++){let p=y*w+x,c=cell(l,p),dr=direction(l,p,s.t),d=document.createElement('div'),symbol=document.createElement('span'),label=document.createElement('small');
  let name=c==='#'?'rock':c==='G'?'lantern post':c==='S'&&!s.c?'loose seedpod':dr>=0?'current '+words[dr]:'still water';
  d.className='tile '+(c==='#'?'rock':c==='G'?'goal':c==='S'&&!s.c?'seed':dr<0?'calm':'flow')+(s.p===p?' boat':'');
  symbol.className='symbol';symbol.textContent=c==='#'?'×':c==='G'?'⚑':c==='S'&&!s.c?'◆':dr>=0?glyph[dr]:'○';label.textContent=(y+1)+','+(x+1);d.append(symbol,label);
  if(p===s.p){let i=document.createElement('img');i.src=DATA.sprite;i.alt='';d.append(i);name+=' with Ferry'+(s.c?' carrying seed':'')}
  d.setAttribute('aria-label',coord(l,p)+' '+name);board.append(d);row.push(name)}
  map.push('Row '+(y+1)+': '+row.join(', '));}
 board.setAttribute('aria-label',l.title+'. '+map.join('. '));
 for(let a of moves){let p=preview(l,s,a),b=actions[a].b;b.disabled=!p;actions[a].desc.textContent=description(l,s,a,p)}
 $('undo').disabled=ses.states.length===1;$('message').textContent=ses.msg;$('checkResult').textContent=ses.check;
}
function go(a){const l=room(),s=current(),ses=session(),p=preview(l,s,a);if(!p)return;ses.states.push(p.after);ses.check='';ses.msg=description(l,s,a,p)+'. '+(finish(l,p.after)?'Delivered safely!':'Tide reverses.');render()}
function undo(){let ses=session();if(ses.states.length>1){ses.states.pop();ses.msg='Stroke undone, including tide and cargo.';ses.check='';render()}}
function reset(){sessions[selected]={states:[start(room())],msg:'Back to the starting bank.',check:''};render()}
$('undo').addEventListener('click',undo);$('reset').addEventListener('click',reset);$('check').addEventListener('click',()=>{let n=census(room(),current()).min;session().check=n===null?'No route remains. Undo can help.':n===0?'Delivered.':n+' more strokes at minimum; a route still exists.';render()});
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;let k=e.key,act={ArrowUp:'N',ArrowRight:'E',ArrowDown:'S',ArrowLeft:'W',w:'N',d:'E',s:'S',a:'W',' ':'Wait'}[k];if(k===' '&&e.target?.tagName==='BUTTON')return;if(act){e.preventDefault();go(act)}else if(k.toLowerCase()==='u'){e.preventDefault();undo()}});
render();
