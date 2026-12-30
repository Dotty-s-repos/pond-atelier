const fs=require('fs'),vm=require('vm'),assert=require('assert');
const D=__dirname,data=JSON.parse(fs.readFileSync(D+'/poses.json'));
let count=0;function eq(a,b){assert.deepStrictEqual(a,b);count++}
class E{constructor(){this.attrs={};this.handlers={};this.children=[];this.style={};this.value=0;this.textContent=''}setAttribute(k,v){this.attrs[k]=v}getAttribute(k){return this.attrs[k]??null}addEventListener(k,f){this.handlers[k]=f}append(...x){this.children.push(...x)}fire(k){this.handlers[k]()}}
let nodes=new Map(),doc=new E;doc.getElementById=k=>{if(!nodes.has(k))nodes.set(k,new E);return nodes.get(k)};doc.createElement=()=>new E;doc.hidden=false;
let next=1,frames=new Map;function raf(f){const n=next++;frames.set(n,f);return n}function cancel(n){frames.delete(n)}function tick(now){const arr=[...frames.values()];frames.clear();arr.forEach(f=>f(now))}
let ctx={document:doc,requestAnimationFrame:raf,cancelAnimationFrame:cancel,module:{exports:{}},console};vm.createContext(ctx);
let html=fs.readFileSync(D+'/study.html','utf8');let script=html.match(/<script>([\s\S]*?)<\/script>/)[1];vm.runInContext(script,ctx);
const $=doc.getElementById,{at,start,wrap}=ctx.module.exports;
for(let m of ['even','stroke']){
 let expected=data.poses.flatMap((p,i)=>Array(p[m]).fill(i));eq(expected.length,1440);
 for(let t=-1440;t<2880;t++){eq(at(t,m),expected[(t%1440+1440)%1440]);eq(wrap(t),(t%1440+1440)%1440)}
 for(let i=0;i<8;i++)eq(start(i,m),expected.indexOf(i));
 $(m).fire('click');
 for(let t=0;t<1440;t++){$('time').value=t;$('time').fire('input');eq(+$('stage').getAttribute('data-pose'),expected[t]);eq(+$('time').value,t);eq($('strip').children.filter(x=>x.getAttribute('aria-pressed')==='true').length,1)}
}
$('reset').fire('click');eq(+$('time').value,0);$('prev').fire('click');eq(+$('stage').getAttribute('data-pose'),7);$('next').fire('click');eq(+$('time').value,0);
$('strip').children[3].fire('click');eq(+$('time').value,start(3,'stroke'));let before=$('time').value;$('even').fire('click');eq($('time').value,before);eq(+$('stage').getAttribute('data-pose'),at(+before,'even'));
$('track').children[6].fire('click');eq(+$('time').value,1080);
$('reset').fire('click');$('play').fire('click');eq(frames.size,1);tick(100);tick(245);eq(+$('time').value,145);
$('stroke').fire('click');eq(+$('time').value,145);eq(frames.size,1);tick(1600);eq(+$('time').value,60);
$('play').fire('click');eq(frames.size,0);tick(1700);eq(+$('time').value,60);
$('play').fire('click');tick(2000);doc.hidden=true;doc.fire('visibilitychange');eq(frames.size,0);eq($('play').textContent,'Play loop');$('reset').fire('click');eq(+$('time').value,0);
console.log(count,'actual-inline script model and DOM mock checks');
