const R=require('./repair.js'),L=require('./model.js'),vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict'),oracle=require('./repair-oracle.json');
const page=fs.readFileSync('repair.html','utf8'),els={};let focus=null;
for(const [,id] of page.matchAll(/id="([^"]+)"/g))els[id]={value:'',textContent:'',innerHTML:'',disabled:false,attrs:{},events:{},setAttribute(k,v){this.attrs[k]=v},addEventListener(k,v){this.events[k]=v},focus(){focus=id}};
const c=vm.createContext({document:{getElementById:id=>els[id]}});
for(const [,code] of page.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(code,c);
let checks=0,frames=0;
const eq=(a,b)=>{assert.deepEqual(a,b);checks++};
const click=id=>{assert(!els[id].disabled);els[id].focus();els[id].events.click()};
const submit=s=>{els.draft.value=s;els.form.events.submit({preventDefault(){}})};
const colorsFromGrid=id=>[...els[id].innerHTML.matchAll(/<td class="(?:clear|amber|teal)(?: changed)?" aria-label="[^"]+">([CAT])<\/td>/g)].map(m=>m[1]).join('');
const num=id=>Number(els[id].textContent);
for(const f of oracle.fixtures){
 submit(f.board);eq(num('minimum'),f.minimum);eq(num('count'),f.count);eq(colorsFromGrid('source'),f.board);
 const actual=[];
 for(let k=0;k<f.count;k++){
  els.slider.value=String(k+1);els.slider.events.input();frames++;
  eq(els.rank.textContent,'Repair '+(k+1)+' of '+f.count);
  eq(els.prev.disabled,k===0);eq(els.next.disabled,k===f.count-1);
  eq(els.slider.disabled,f.count===1);eq((els.target.innerHTML.match(/class="[^"]* changed"/g)||[]).length,f.minimum);
  eq((els.source.innerHTML.match(/class="[^"]* changed"/g)||[]).length,f.minimum);
  eq((els.reasons.innerHTML.match(/<li>/g)||[]).length,10);
  actual.push(colorsFromGrid('target'));
 }
 eq(actual.sort(),f.solutions);
}
click('p2');eq(num('minimum'),2);eq(num('count'),2);eq(els.p2.attrs['aria-pressed'],'true');click('next');eq(focus,'prev');eq(els.rank.textContent,'Repair 2 of 2');const before=colorsFromGrid('target');
submit('BAD');eq(els.rank.textContent,'Repair 2 of 2');eq(colorsFromGrid('target'),before);eq(els.p2.attrs['aria-pressed'],'true');
click('restore');eq(els.draft.value.replace(/\s/g,''),oracle.fixtures[2].board);eq(els.rank.textContent,'Repair 2 of 2');
click('prev');eq(focus,'next');eq(els.rank.textContent,'Repair 1 of 2');
click('p0');eq(num('count'),1);eq(els.slider.disabled,true);
click('p3');eq(num('count'),512);els.slider.value='512';els.slider.events.input();eq(els.rank.textContent,'Repair 512 of 512');
click('p1');eq(num('minimum'),2);eq(num('count'),1);
console.log({checks,frames});
