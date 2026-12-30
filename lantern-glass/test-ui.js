const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict'),L=require('./model.js');
const page=fs.readFileSync('bench.html','utf8'),els={};let focus=null;
for(const [,id] of page.matchAll(/id="([^"]+)"/g)){
 els[id]={value:'',textContent:'',innerHTML:'',disabled:false,attrs:{},events:{},setAttribute(k,v){this.attrs[k]=v},addEventListener(k,v){this.events[k]=v},focus(){if(focus===id)return;focus=id;if(this.events.focus)this.events.focus()},showModal(){this.open=true},close(){this.open=false;this.events.close?.()}};
}
els.mode.value='eight';els.color.value='1';
const c=vm.createContext({document:{getElementById:id=>els[id]}});for(const [,code] of page.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(code,c);
let checks=0,shots=0;const eq=(a,b)=>{assert.deepEqual(a,b);checks++};
const click=id=>{assert(!els[id].disabled,id);els[id].focus();els[id].events.click()};
const change=(id,v)=>{els[id].value=String(v);els[id].events.change()};
const snapshot=()=>Array.from({length:49},(_,i)=>L.colors.indexOf(els['cell'+i].attrs['data-color']));
const check=(b,mode,color,active)=>{
 eq(snapshot(),b);eq(els.column.value,'ABCDEFG'[active%7]);eq(els.row.value,String(Math.floor(active/7)+1));
 eq(Array.from({length:49},(_,i)=>i).filter(i=>els['cell'+i].tabIndex===0),[active]);
 eq(Array.from({length:49},(_,i)=>i).filter(i=>els['cell'+i].attrs['data-target']==='true'),L.orbit(7,active,mode));
 eq(els.matching.textContent,L.paint(b,7,active,mode,color).changed.length+' of '+L.orbit(7,active,mode).length+' panes would change.');
 for(let i=0;i<49;i++)eq(els['cell'+i].attrs['aria-label'],'ABCDEFG'[i%7]+(Math.floor(i/7)+1)+', '+L.colors[b[i]]);
 eq(['clearCount','amberCount','tealCount'].map(x=>Number(els[x].textContent)),L.counts(b));shots++;
};
const key=(i,k)=>{let canceled=false;els['cell'+i].events.keydown({key:k,preventDefault(){canceled=true}});return canceled};
const empty=Array(49).fill(0);check(empty,'eight',1,24);
for(const mode of L.modes)for(let i=0;i<49;i++)for(let color=0;color<3;color++){
 if(!els.clear.disabled)click('clear');
 change('mode',mode);change('color',color);els['cell'+i].focus();check(empty,mode,color,i);
 click('cell'+i);const b=L.paint(empty,7,i,mode,color).next;check(b,mode,color,i);
 if(color){click('undo');check(empty,mode,color,i);click('redo');check(b,mode,color,i)}
}
// Coordinate selects, explicit painting, mixed-color orbit, no-op preserved redo.
if(!els.clear.disabled)click('clear');change('mode','single');change('color',1);change('column','B');change('row',2);click('paint');
check(L.paint(empty,7,8,'single',1).next,'single',1,8);
change('mode','eight');change('color',2);click('paint');eq(els.amberCount.textContent,0);eq(els.tealCount.textContent,4);
click('undo');eq(els.amberCount.textContent,1);eq(els.tealCount.textContent,0);eq(els.redo.disabled,false);
change('mode','single');change('color',1);click('paint');eq(els.redo.disabled,false);click('redo');eq(els.tealCount.textContent,4);
// Direction keys, home/end and no global shortcuts; preview modal copy and restore.
els.cell24.focus();eq(key(24,'ArrowRight'),true);eq(focus,'cell25');eq(key(25,'Home'),true);eq(focus,'cell21');eq(key(21,'ArrowLeft'),true);eq(focus,'cell21');eq(key(21,'End'),true);eq(focus,'cell27');eq(key(27,' '),false);
const before=snapshot();click('frame');eq(els.modal.open,true);eq(focus,'close');eq(els.lantern.innerHTML.includes('viewBox'),false);eq((els.lantern.innerHTML.match(/<rect /g)||[]).length,51);
click('close');eq(els.modal.open,false);eq(focus,'frame');eq(snapshot(),before);
console.log({checks,shots});
