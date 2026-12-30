'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const s=require('./story.json'),m=require('./model.js'),rooms=require('./art/rooms.json'),html=fs.readFileSync(__dirname+'/index.html','utf8');
let checks=0;const eq=(a,b)=>{assert.deepStrictEqual(a,b);checks++};
class E{
 constructor(){this.children=[];this.textContent='';this.events={};this.attrs={};this.hidden=false;this.disabled=false;this.className='';this.focused=false;this.classList={toggle:(_,v)=>this.ending=v};}
 appendChild(e){this.children.push(e);return e;}
 replaceChildren(...es){this.children=es;}
 addEventListener(ev,fn){this.events[ev]=fn;}
 setAttribute(k,v){this.attrs[k]=v;}
 click(){if(!this.disabled)this.events.click();}
 focus(){this.focused=true;}
}
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
const els=Object.fromEntries(ids.map(id=>[id,new E()]));
const context=vm.createContext({document:{getElementById:id=>{assert.ok(els[id]);return els[id]},createElement:()=>new E()}});
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],context);
function inspect(state){
 let v=m.view(s,state),room=v.finished?s.final:v.room;
 eq(els['room-title'].textContent,v.finished?v.ending:room.title);
 eq(els['room-art'].alt,rooms.find(x=>x.id===room.id).alt);
 eq(els['room-art'].src,'data:image/png;base64,'+fs.readFileSync(__dirname+'/art/'+room.id+'.png').toString('base64'));
 eq(els.undo.disabled,!v.step);eq(els.restart.disabled,!v.step);
 eq(els.response.hidden,v.finished||!v.last);
 eq(els.last.textContent,v.finished?'':v.last||'');
 eq(els['room-body'].hidden,v.finished);eq(els.ending.hidden,!v.finished);
 eq(els['collection-count'].textContent,v.exhibits.length+' / 4 plinths filled');
 eq(els.exhibits.children.map(e=>e.children.length?e.children[0].textContent:e.textContent),s.rooms.map((r,i)=>v.exhibits[i]?.title||r.title+' — empty plinth'));
 eq(els.progress.children.map(e=>e.attrs['aria-current']||''),[...s.rooms,s.final].map((r,i)=>i===v.step&&!v.finished?'step':''));
 if(v.finished){
  eq(els['ending-text'].textContent,v.endingText);eq(els.callbacks.children.map(e=>e.textContent),v.callbacks);
  eq(els.choices.children.length,0);
 }else{
  eq(els.narration.textContent,room.narration);
  eq(els.choices.children.map(e=>e.children[1].textContent),room.choices.map(c=>c.label));eq(els.callbacks.children.length,0);
 }
}
// Traverse by clicking actual inline UI buttons; return via Undo after each.
let leaves=0;
function walk(state){
 inspect(state);const v=m.view(s,state);
 if(v.finished){leaves++;return;}
 for(let i=0;i<v.room.choices.length;i++){
  const next=m.select(s,state,v.room.choices[i].id);els['room-title'].focused=false;
  els.choices.children[i].click();eq(els['room-title'].focused,true);walk(next);
  els.undo.click();inspect(state);
 }
}
walk(m.initial());eq(leaves,243);
els.choices.children[0].click();els.restart.click();inspect(m.initial());
let st=m.initial();for(let i=0;i<5;i++){let v=m.view(s,st);st=m.select(s,st,v.room.choices[1].id);els.choices.children[1].click();}
inspect(st);els['new-story'].click();inspect(m.initial());
console.log(checks.toLocaleString('en-US')+' actual-inline viewer mock assertions across '+leaves+' completed routes.');
