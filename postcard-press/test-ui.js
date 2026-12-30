'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const ids=['designTab','playTab','brushMode','palMode','brushPanel','modeTitle','hint','brushes','pals','board','undo','return','clear','print','play','check','revealCount','proof','clues','count','status','json','example','import'];
const elements=Object.fromEntries(ids.map(id=>[id,{attrs:{},textContent:'',innerHTML:'',value:'',disabled:false,classes:new Set(),listeners:{},setAttribute(k,v){this.attrs[k]=v},classList:{toggle(k,v){if(v)elements[id].classes.add(k);else elements[id].classes.delete(k)}},addEventListener(k,v){this.listeners[k]=v}}]));
let focus='',checks=0;const ck=(x,y)=>{assert.deepEqual(x,y);checks++};
const ctx=vm.createContext({document:{getElementById:id=>elements[id],querySelector:q=>({focus(){focus=q}})}});
for(let [,s] of fs.readFileSync(__dirname+'/press.html','utf8').matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(s,ctx);
const evaln=s=>JSON.parse(vm.runInContext('JSON.stringify('+s+')',ctx));
const e=elements;
function click(id,kind,i){e[id].listeners.click({target:{closest:s=>s==='[data-'+kind+']'?{dataset:{[kind]:String(i)}}:null}});}
const example=require('./example.json');
ck(evaln('photo'),example.solution);ck(e.print.disabled,false);ck(e.play.disabled,true);
e.print.onclick();let card=JSON.parse(e.json.value);ck(card.clues.length,2);ck(Object.keys(card),['grid','rows','cols','clues']);ck(e.proof.textContent.includes('18 possible'),true);ck(e.play.disabled,false);
click('brushes','brush',4);ck(focus,'[data-brush="4"]');click('board','cell',0);ck(evaln('g'),example.grid);ck(e.status.textContent.includes('Return that pal'),true);ck(e.json.value.includes('clues'),true);
click('board','cell',1);ck(evaln('g')[1],4);ck(e.play.disabled,true);ck(e.json.value,'');e.undo.onclick();ck(evaln('g'),example.grid);ck(e.undo.disabled,true);
click('pals','pal',0);e.return.onclick();ck(evaln('photo')[0],-1);ck(e.print.disabled,true);e.undo.onclick();ck(evaln('photo'),example.solution);e.print.onclick();
e.play.onclick();ck(evaln('playing'),true);ck(evaln('attempt'),[-1,-1,-1,-1]);ck(e.brushPanel.classes.has('hide'),true);
e.revealCount.onclick();ck(e.count.textContent,'1 compatible photo remains.');
for(let i=0;i<4;i++){click('pals','pal',i);click('board','cell',example.solution[i]);ck(evaln('attempt')[i],example.solution[i]);ck(focus,'[data-cell="'+example.solution[i]+'"]');}
ck(e.status.textContent,'Postcard solved!');e.check.onclick();ck(e.status.textContent,'Postcard solved!');
e.return.onclick();ck(evaln('attempt')[3],-1);e.undo.onclick();ck(evaln('attempt'),example.solution);
e.designTab.onclick();ck(evaln('photo'),example.solution);ck(evaln('playing'),false);e.playTab.onclick();ck(evaln('attempt'),example.solution);
e.json.value='{';e.import.onclick();ck(e.status.textContent,'Invalid JSON.');ck(evaln('attempt'),example.solution);
e.json.value=JSON.stringify({...card,rows:[0,0,0,0]});e.import.onclick();ck(e.status.textContent.includes('invalid'),true);ck(evaln('attempt'),example.solution);
e.json.value=JSON.stringify(card);e.import.onclick();ck(evaln('attempt'),[-1,-1,-1,-1]);ck(evaln('current'),card);
e.designTab.onclick();e.clear.onclick();ck(evaln('photo'),[-1,-1,-1,-1]);e.undo.onclick();ck(evaln('photo'),example.solution);
e.example.onclick();ck(evaln('photo'),example.solution);ck(evaln('playing'),false);ck(e.undo.disabled,true);
console.log({checks});
