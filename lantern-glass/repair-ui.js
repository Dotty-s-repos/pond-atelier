'use strict';
const $=id=>document.getElementById(id),letters='ABCDEFG',labels='CAT';
const nm=i=>letters[i%7]+(Math.floor(i/7)+1),formatted=b=>Repair.encode(b).match(/.{7}/g).join('\n');
let b,r,rank=0,title='',presetIndex=-1;
function grid(board,changes,caption){
 let s='<table aria-label="'+caption+'"><thead><tr><th></th>'+[...letters].map(c=>'<th scope="col">'+c+'</th>').join('')+'</tr></thead><tbody>';
 for(let y=0;y<7;y++){
  s+='<tr><th scope="row">'+(y+1)+'</th>';
  for(let x=0;x<7;x++){
   const i=y*7+x,changed=changes.includes(i);
   s+='<td class="'+Lantern.colors[board[i]]+(changed?' changed':'')+'" aria-label="'+nm(i)+', '+Lantern.colors[board[i]]+(changed?', changed':'')+'">'+labels[board[i]]+'</td>';
  }
  s+='</tr>';
 }
 return s+'</tbody></table>';
}
function render(){
 const p=Repair.solution(b,r,rank);
 $('case').textContent=title;$('minimum').textContent=r.minimum;$('count').textContent=r.count;
 $('explain').textContent=r.minimum===0?'The source already has eight-way symmetry.':r.count===1?'There is exactly one minimum repair.':r.count+' different finished windows tie for the minimum.';
 $('source').innerHTML=grid(b,p.changed,'Original window, outlined cells change');
 $('target').innerHTML=grid(p.next,p.changed,'Proposed symmetric repair, outlined cells change');
 $('changes').textContent=p.changed.length?'Changes: '+p.changed.map(i=>nm(i)+' '+labels[b[i]]+' → '+labels[p.next[i]]).join('; ')+'.':'No panes change.';
 $('rank').textContent='Repair '+(rank+1)+' of '+r.count;
 $('slider').max=r.count;$('slider').value=rank+1;$('slider').disabled=r.count===1;
 $('prev').disabled=rank===0;$('next').disabled=rank===r.count-1;
 $('reasons').innerHTML=r.choices.map((o,i)=>'<li>'+o.cells.map(nm).join(', ')+' · source C/A/T '+o.counts.join('/')+' · '+o.cost+' change(s); '+o.allowed.map(x=>labels[x]).join(' or ')+' allowed; selected '+labels[p.picked[i]]+'.</li>').join('');
 for(let i=0;i<4;i++)$('p'+i).setAttribute('aria-pressed',String(presetIndex===i));
}
function set(board,label,i=-1){
 b=board;r=Repair.solve(b);rank=0;title=label;presetIndex=i;$('draft').value=formatted(b);$('note').textContent='Now comparing '+title+'.';render();
}
for(let i=0;i<4;i++)$('p'+i).addEventListener('click',()=>set(Repair.decode(PRESETS[i].board),PRESETS[i].name,i));
$('form').addEventListener('submit',e=>{e.preventDefault();let next;try{next=Repair.decode($('draft').value)}catch(_){$('note').textContent='Enter exactly 49 C/A/T letters (spaces and newlines allowed). Current comparison retained.';return}set(next,'Custom window')});
$('restore').addEventListener('click',()=>{$('draft').value=formatted(b);$('note').textContent='Draft restored; current repair unchanged.'});
$('slider').addEventListener('input',()=>{rank=Math.max(0,Math.min(r.count-1,Math.round(Number($('slider').value))-1));render()});
$('prev').addEventListener('click',()=>{if(rank>0)rank--;render();if($('prev').disabled&&!$('next').disabled)$('next').focus()});
$('next').addEventListener('click',()=>{if(rank<r.count-1)rank++;render();if($('next').disabled&&!$('prev').disabled)$('prev').focus()});
set(Repair.decode(PRESETS[2].board),PRESETS[2].name,2);
