'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const ids=['cards','title','clues','pals','board','progress','count','countToggle','palette','undo','return','message','reset','check'];
const el=Object.fromEntries(ids.map(id=>[id,{attrs:{},textContent:'',innerHTML:'',listeners:{},disabled:false, setAttribute(k,v){this.attrs[k]=v}, addEventListener(k,v){this.listeners[k]=v}}]));
let focus='',checks=0;
function ck(a,b){assert.deepEqual(a,b);checks++;}
const ctx={document:{getElementById:id=>el[id],querySelector:q=>({focus(){focus=q}})}};
vm.createContext(ctx);
const html=fs.readFileSync(__dirname+'/play.html','utf8');
for(const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(match[1],ctx);
const words=()=>el.message.textContent;
const p=()=>JSON.parse(vm.runInContext('JSON.stringify(state().p)',ctx));
const btn=(kind,n)=>({closest:s=>s==='[data-'+kind+']'?{dataset:{[kind]:String(n)}}:null});
function click(id,kind,n){el[id].listeners.click({target:btn(kind,n)});}
function key(n,k){let prevented=false;el.board.listeners.keydown({target:btn('cell',n),key:k,preventDefault(){prevented=true}});return prevented;}
const cards=require('./cards.json');
ck(el.progress.textContent,'0/4 pals placed · 0/3 postcards solved');
ck(el.board.innerHTML.match(/data-cell=/g).length,16);
ck(el.board.innerHTML.match(/aria-label="[^"]+suitable for Rillcap"/g).length,16);
ck(el.count.textContent,'Candidate count hidden.');
el.countToggle.onclick();ck(el.count.textContent,'1 complete placement extends this board.');
for(let i=0;i<cards.length;i++){
 click('cards','card',i);ck(focus,'[data-card="'+i+'"]');ck(el.title.textContent,cards[i].title);
 ck(p(),[-1,-1,-1,-1]);ck(el.undo.disabled,true);
 const base=el.pals.innerHTML;
 el.palette.onclick();ck(el.pals.innerHTML!==base,true);ck(p(),[-1,-1,-1,-1]);
 el.palette.onclick();ck(el.pals.innerHTML,base);
 ck(key(5,'ArrowRight'),true);ck(focus,'[data-cell="6"]');
 ck(key(7,'ArrowRight'),true);ck(focus,'[data-cell="7"]');
 ck(key(1,'ArrowUp'),true);ck(focus,'[data-cell="7"]');
 el.check.onclick();ck(words(),'Some pals are still missing.');
 for(let j=0;j<4;j++){
  click('pals','pal',j);ck(focus,'[data-pal="'+j+'"]');
  const bad=cards[i].grid.findIndex(v=>![[0,1],[2,3],[3,4],[0,2]][j].includes(v));
  let before=p();click('board','cell',bad);ck(p(),before);ck(words().includes('terrain')||words().includes('already has'),true);
  click('board','cell',cards[i].solution[j]);ck(p()[j],cards[i].solution[j]);ck(focus,'[data-cell="'+cards[i].solution[j]+'"]');
 }
 ck(words(),'Postcard complete! Every trace agrees.');ck(el.progress.textContent,'4/4 pals placed · '+(i+1)+'/3 postcards solved');
 ck(el.count.textContent,'1 complete placement extends this board.');
 el.return.onclick();ck(p()[3],-1);ck(focus,'[data-pal="3"]');
 el.undo.onclick();ck(p(),cards[i].solution);ck(el.progress.textContent,'4/4 pals placed · '+(i+1)+'/3 postcards solved');
}
click('cards','card',0);ck(p(),cards[0].solution);
el.reset.onclick();ck(p(),[-1,-1,-1,-1]);ck(el.progress.textContent,'0/4 pals placed · 2/3 postcards solved');ck(el.undo.disabled,true);
click('cards','card',2);ck(p(),cards[2].solution);ck(el.count.textContent,'1 complete placement extends this board.');
el.countToggle.onclick();ck(el.count.textContent,'Candidate count hidden.');
console.log({checks});
