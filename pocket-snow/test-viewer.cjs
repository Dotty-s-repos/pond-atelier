const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const html=fs.readFileSync("shake.html","utf8");
function test(initial){
 class E{constructor(){this.events={};this.attrs={};this.hidden=false;this.checked=false;this.disabled=false;this.value="0";this.textContent="";}
 addEventListener(k,fn){this.events[k]=fn;}
 setAttribute(k,v){this.attrs[k]=v;}
 fire(k="click",arg={}){if(!this.disabled)this.events[k](arg);}}
 const el={};for(const m of html.matchAll(/\bid="([^"]+)"/g)){assert(!el[m[1]]);el[m[1]]=new E();}
 let timer=null,doc=new E(),mq=new E();mq.matches=initial;doc.getElementById=k=>{assert(el[k],k);return el[k];};
 let serial=0;const ctx=vm.createContext({window:{matchMedia:()=>mq},document:doc,setInterval:f=>{assert.equal(timer,null);timer=f;return ++serial;},clearInterval:()=>{timer=null;}});
 for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(m[1],ctx);
 let n=0;
 const eq=(a,b)=>{assert.equal(a,b);n++},click=k=>el[k].fire(),at=v=>{el.seek.value=""+v;el.seek.fire("input");};
 const frame=v=>{eq(el.seek.value,String(v));eq(el.still.hidden,v!==0&&v!==144);eq(el.moving.hidden,v===0||v===144);};
 frame(0);eq(timer,null);eq(el.reduce.checked,initial);eq(el.pause.disabled,true);
 if(initial){click("shake");frame(72);eq(timer,null);eq(el.pause.disabled,true);click("reset");frame(0);el.reduce.checked=false;el.reduce.fire("change");}
 click("shake");eq(typeof timer,"function");frame(0);timer();frame(1);eq(el.pause.textContent,"Pause");click("pause");eq(timer,null);frame(1);click("pause");timer();frame(2);
 at(72);eq(timer,null);frame(72);eq(el["s0"].attrs.x!==undefined,true);eq(el.seek.attrs["aria-valuetext"],"3.00 of 6 seconds");
 click("pause");timer();frame(73);doc.hidden=true;doc.fire("visibilitychange");eq(timer,null);frame(73);
 click("shake");for(let i=0;i<144;i++)timer();frame(144);eq(timer,null);eq(el.pause.disabled,true);eq(el.state.textContent,"The snow has settled again.");
 click("shake");timer();mq.fire("change",{matches:true});eq(timer,null);frame(1);eq(el.reduce.checked,true);click("shake");frame(72);eq(timer,null);
 for(let i=0;i<=144;i++){at(i);frame(i);eq(timer,null);}
 click("reset");frame(0);eq(el.seek.attrs["aria-valuetext"],"Still");return n;
}
console.log(test(false)+test(true),"exact-page mock UI assertions");
