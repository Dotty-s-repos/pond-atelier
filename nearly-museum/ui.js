(function(){
'use strict';
const story=globalThis.MUSEUM_STORY,art=globalThis.MUSEUM_ART,m=globalThis.NearlyMuseum;
m.validate(story);
let state=m.initial();
const $=id=>document.getElementById(id),rooms=[...story.rooms,story.final];
function create(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
function render(focus=false){
 const v=m.view(story,state);
 $('intro').textContent=story.intro;
 $('room-title').textContent=v.finished?v.ending:v.room.title;
 $('status').textContent=v.finished?'Exhibition complete. Four exhibits on display.':'Room '+(v.step+1)+' of '+v.total+'. '+v.exhibits.length+' of 4 exhibits chosen.';
 $('undo').disabled=!v.step;$('restart').disabled=!v.step;
 $('response').hidden=v.finished||!v.last;
 $('last').textContent=v.finished?'':v.last||'';
 $('room-body').hidden=v.finished;$('ending').hidden=!v.finished;
 $('panel').classList.toggle('ending',v.finished);
 const roomId=v.finished?story.final.id:v.room.id;
 $('room-art').src=art[roomId].src;$('room-art').alt=art[roomId].alt;
 $('art-caption').textContent=v.finished?'The last room of the museum.':'An illustration of the room before your choice.';
 $('progress').replaceChildren(...rooms.map((r,i)=>{
  const li=create('li',r.title,i<v.step?'done':'');
  if(i===v.step&&!v.finished)li.setAttribute('aria-current','step');
  return li;
 }));
 $('collection-count').textContent=v.exhibits.length+' / '+story.rooms.length+' plinths filled';
 $('exhibits').replaceChildren(...story.rooms.map((r,i)=>{
  const e=v.exhibits[i];if(!e)return create('li',r.title+' — empty plinth','exhibit empty');
  const li=create('li',undefined,'exhibit');li.appendChild(create('strong',e.title));li.appendChild(create('span',e.caption));return li;
 }));
 $('choices').replaceChildren();
 $('callbacks').replaceChildren();
 if(v.finished){
  $('ending-text').textContent=v.endingText;
  $('callbacks').replaceChildren(...v.callbacks.map(t=>create('li',t)));
 }else{
  $('narration').textContent=v.room.narration;
  $('choices').replaceChildren(...v.room.choices.map((c,i)=>{
   let b=create('button');b.type='button';b.appendChild(create('span',String(i+1)+'.','choice-num'));b.appendChild(create('span',c.label));
   b.addEventListener('click',()=>{state=m.select(story,state,c.id);render(true);});return b;
  }));
 }
 if(focus)$('room-title').focus();
}
$('undo').addEventListener('click',()=>{state=m.undo(story,state);render(true);});
function restart(){state=m.initial();render(true);}
$('restart').addEventListener('click',restart);
$('new-story').addEventListener('click',restart);
render();
})();
