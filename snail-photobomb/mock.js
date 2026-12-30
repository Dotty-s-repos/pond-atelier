const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const ids=['a-right','b-left','b-right','c-left','full-ab','full-bc','none','ab','bc','answer','reveal','status'];
let checks=0;const eq=(a,b)=>{assert.deepEqual(a,b);checks++};
class Element{
 constructor(){this.attrs={};this.on=false;this.classList={toggle:(name,v)=>{this.on=v}};this.textContent='';this.hidden=false;}
 setAttribute(k,v){this.attrs[k]=v}
 addEventListener(k,f){this.click=f}
}
const els=Object.fromEntries(ids.map(i=>[i,new Element()]));
const html=fs.readFileSync('read.html','utf8');
vm.runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],{document:{getElementById:id=>els[id]}});
function state(mode,opened){
 const expected=mode==='ab'?['a-right','b-left','full-ab']:mode==='bc'?['b-right','c-left','full-bc']:[];
 eq(ids.slice(0,6).filter(i=>els[i].on),expected);
 eq(els.answer.hidden,!opened);eq(els.reveal.attrs['aria-expanded'],String(opened));
 for(const i of ['ab','bc','none'])eq(els[i].attrs['aria-pressed'],String(mode===i));
}
state('none',false);
for(const m of ['ab','bc','none','ab','none','bc']){
 els[m].click();state(m,false);els.reveal.click();state(m,true);els.reveal.click();state(m,false)
}
for(const [i,m] of ['postcard-1.png','postcard-2.png','postcard-3.png','garden.png'].entries()){
 let data=[...html.matchAll(/src="data:image\/png;base64,([^"]+)"/g)][i][1];eq(Buffer.from(data,'base64'),fs.readFileSync(m))
}
console.log(checks,'actual inline script and embedded PNG checks passed');
