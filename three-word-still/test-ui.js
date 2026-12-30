const fs=require('fs'),vm=require('vm'),a=require('node:assert/strict'),html=fs.readFileSync('view.html','utf8');
let n=0;const eq=(x,y)=>{a.deepEqual(x,y);n++};
const imgs=[...html.matchAll(/data:image\/png;base64,([A-Za-z0-9+/=]+)/g)].map(x=>Buffer.from(x[1],'base64'));
eq(imgs[0],fs.readFileSync('night.png'));eq(imgs[1],fs.readFileSync('dusk.png'));
class E{constructor(){this.style={};this.attrs={};this.events={}}setAttribute(k,v){this.attrs[k]=v}addEventListener(k,v){this.events[k]=v}}
const e=Object.fromEntries(['wipe','dusk-image','line','dusk','split','night','status'].map(k=>[k,new E()]));
vm.runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],{document:{getElementById:k=>e[k]}});
function check(x){eq(e.wipe.value,String(x));eq(e['dusk-image'].style.clipPath,'inset(0 '+(100-x)+'% 0 0)');eq(e.line.style.left,x+'%');eq(e.line.hidden,x===0||x===100);eq(e.status.textContent,'Dusk '+x+'% · Night '+(100-x)+'%');for(const k of ['dusk','split','night'])eq(e[k].attrs['aria-pressed'],String(k===(x===100?'dusk':x===0?'night':'split')))}
check(50);
for(let i=0;i<=100;i++){e.wipe.value=String(i);e.wipe.events.input();check(i)}
for(const [k,x] of [['dusk',100],['night',0],['split',50]]){e[k].events.click();check(x)}
console.log(n+' embedded image and actual inline mock controls checks');
