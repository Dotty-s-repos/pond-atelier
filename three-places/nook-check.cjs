const fs=require("fs"),vm=require("vm"),assert=require("assert/strict"),report=require("./report.json");
const html=fs.readFileSync("nook.html","utf8"),source=fs.readFileSync("scene.svg","utf8");
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
assert.equal(scripts[0],fs.readFileSync("room.js","utf8"));assert.equal(scripts[1],fs.readFileSync("nook-ui.js","utf8"));assert(html.includes(source));assert(!/<(?:script|link|img)[^>]+(?:src|href)=/i.test(html));
class E{
 constructor(){this.value="";this.disabled=false;this.textContent="";this.attrs={};this.listeners={};}
 setAttribute(k,v){this.attrs[k]=v}
 addEventListener(k,f){this.listeners[k]=f}
 focus(){doc.activeElement=this}
 fire(k){if(k==="click"&&this.disabled)return;this.listeners[k]?.({target:this})}
}
const elements=new Map,doc={getElementById(id){if(!elements.has(id))elements.set(id,new E);return elements.get(id)}};
const $=id=>doc.getElementById(id),context=vm.createContext({document:doc});
scripts.forEach(s=>vm.runInContext(s,context));
const state=()=>JSON.parse(vm.runInContext("JSON.stringify(session.snapshot())",context));
const arr=s=>[s.frog,s.cushion,s.lantern,s.weather,s.awning],key=a=>a.join("/");
const click=id=>$(id).fire("click"),act=([kind,val])=>{
 if(kind==="invite")click("invite-"+val);
 else if(kind==="pause")click("pause");
 else{const id=({cushion:"cushion-place",lantern:"lantern-place"})[kind]||kind;$(id).value=val;$(id).fire("change");}
};
let checks=0,reachable=0,actions=0;
const eq=(a,b)=>{checks++;assert.deepEqual(a,b)},ok=v=>{checks++;assert.ok(v)};
const map=new Map(report.states.map(r=>[key(r.at),r]));
const routes=new Map([[key(report.initial),[]]]),queue=[report.initial];
for(let i=0;i<queue.length;i++){
 const a=queue[i];
 for(const [j,t] of map.get(key(a)).moves.entries())if(!routes.has(key(t))){routes.set(key(t),[...routes.get(key(a)),report.actions[j]]);queue.push(t);}
}
const expected={bank:[160,319,294,242,307],sill:[450,237,225,530,242],alcove:[745,286,262,814,278]};
function checkVisual(target){
 const [f,c,l,w,a]=target;
 eq(arr(state().state),target);
 eq($("cushion-place").value,c);eq($("lantern-place").value,l);eq($("weather").value,w);eq($("awning").value,a);
 const ct=expected[c],ft=expected[f],lt=expected[l];
 eq($("cushion").attrs.transform,"translate("+ct[0]+" "+ct[1]+")");
 eq($("fern").attrs.transform,"translate("+ft[0]+" "+(ft[2]-(c===f?9:0))+")");
 eq($("lantern").attrs.transform,"translate("+lt[3]+" "+lt[4]+")");
 eq($("lantern-light").attrs.transform,"translate("+lt[3]+" "+(lt[4]-35)+")");
 const rain=w==="rain",spread=a==="spread";
 for(const id of ["rain-lines","window-rain"])eq($(id).attrs.display,rain?"inline":"none");
 for(const id of ["sun","window-sun"])eq($(id).attrs.display,rain?"none":"inline");
 for(const id of ["bank-sky","window-sky"])eq($(id).attrs.fill,rain?"url(#sky-rain)":"url(#sky-clear)");
 eq($("awning-spread").attrs.display,spread?"inline":"none");eq($("awning-folded").attrs.display,spread?"none":"inline");
 const names={bank:"pond bank",sill:"windowsill",alcove:"alcove"};
 ok($("arrangement").textContent.includes("Fern is at the "+names[f]));eq($("scene-desc").textContent,$("arrangement").textContent);
 eq($("undo").disabled,state().undoCount===0);
}
for(const row of report.states){
 reachable++;click("reset");for(const a of routes.get(key(row.at)))act(a);
 checkVisual(row.at);eq(state().undoCount,row.distance);
 for(const [i,action] of report.actions.entries()){
  actions++;const before=state();const t=row.moves[i];act(action);checkVisual(t);
  const changed=key(t)!==key(row.at);eq(state().undoCount,before.undoCount+(changed?1:0));
  ok($("status").textContent.length>0);
  if(changed){click("undo");checkVisual(row.at);eq(state(),before)}
 }
}
click("reset");act(["weather","rain"]);click("invite-bank");ok($("status").textContent.includes("stays"));eq(state().undoCount,1);
act(["awning","spread"]);click("invite-bank");eq(state().state.frog,"bank");
act(["awning","folded"]);eq(state().state.frog,"bank");click("pause");eq(state().undoCount,4);eq(state().state.frog,"bank");
for(let i=0;i<4;i++)click("undo");
eq(doc.activeElement,$("pause"));eq(arr(state().state),report.initial);
eq($("undo").disabled,true);
console.log({checks,reachable,actions});
