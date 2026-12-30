const assert=require('node:assert/strict'),R=require('./room.js'),report=require('./report.json');
let checks=0;
const eq=(a,b)=>{checks++;assert.deepEqual(a,b)},ok=v=>{checks++;assert.ok(v)};
const make=a=>Object.fromEntries(["frog","cushion","lantern","weather","awning"].map((k,i)=>[k,a[i]]));
const arr=s=>[s.frog,s.cushion,s.lantern,s.weather,s.awning];
const stateKey=a=>a.join("/");
const entries=report.states.map(r=>r.at),A=R.actions;
eq(A.map(a=>[a.kind,a.value]),report.actions);
eq(arr(R.initial),report.initial);
let noops=0,declines=0;
const map=new Map(report.states.map(r=>[stateKey(r.at),r]));
for(const row of report.states){
 const s=make(row.at),before=JSON.stringify(s);
 A.forEach((a,i)=>{
  const r=R.step(s,a);
  eq(arr(r.state),row.moves[i]);eq(r.changed,stateKey(row.moves[i])!==stateKey(row.at));eq(JSON.stringify(s),before);
  ok(r.message.length>0);ok(Object.isFrozen(r.state));
  if(!r.changed){noops++;if(a.kind==="invite"&&a.value!==s.frog)declines++;}
  if(a.kind!=="invite")eq(r.state.frog,s.frog);
 });
 eq(R.describe(s).includes("Fern is at the "+s.frog),true);
}
function bfs(origin){
 const d=new Map([[R.key(origin),0]]),q=[origin];
 for(let i=0;i<q.length;i++){
  const s=q[i],n=d.get(R.key(s))+1;
  for(const a of A){const t=R.step(s,a).state,k=R.key(t);if(!d.has(k)){d.set(k,n);q.push(t)}}
 }
 return d;
}
let diameter=0,pairs=0;
for(const a of entries){
 const d=bfs(make(a));eq(d.size,entries.length);pairs+=d.size;diameter=Math.max(diameter,...d.values());
 if(stateKey(a)===stateKey(report.initial))for(const row of report.states)eq(d.get(stateKey(row.at)),row.distance);
}
eq({noops,distinctDeclines:declines,allPairs:pairs,diameter},Object.fromEntries(["noops","distinctDeclines","allPairs","diameter"].map(k=>[k,report.summary[k]])));
const comm=[];
for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){
 let n=0;for(const a of entries){
  const s=make(a);
  if(R.key(R.step(R.step(s,A[i]).state,A[j]).state)!==R.key(R.step(R.step(s,A[j]).state,A[i]).state))n++;
 }
 if(n)comm.push({a:[A[i].kind,A[i].value],b:[A[j].kind,A[j].value],states:n});
}
eq(comm,report.noncommuting);
const w=R.session(),start=w.snapshot(),act=(kind,value)=>w.act({kind,value});
eq(act("pause","").undoCount,0);
act("weather","rain");eq(act("invite","bank").changed,false);eq(w.snapshot().undoCount,1);
act("awning","spread");act("invite","bank");eq(w.snapshot().state.frog,"bank");
act("awning","folded");eq(w.snapshot().state.frog,"bank");
eq(act("pause","").undoCount,4);
eq(w.undo().state.awning,"spread");eq(w.undo().state.frog,"sill");eq(w.undo().state.awning,"folded");eq(w.undo().state,start.state);eq(w.undo().changed,false);
act("cushion","alcove");act("lantern","bank");eq(act("invite","alcove").state.frog,"alcove");eq(w.reset().state,start.state);eq(w.snapshot().undoCount,0);
// Reconstruct every reachable state via shortest route and verify exact Undo, including no-op pause.
for(const target of entries){
 const parents=new Map([[R.key(R.initial),null]]),q=[R.initial];
 for(let i=0;i<q.length&&!parents.has(stateKey(target));i++){
  for(const a of A){const t=R.step(q[i],a).state,k=R.key(t);if(!parents.has(k)){parents.set(k,[R.key(q[i]),a]);q.push(t)}}
 }
 let k=stateKey(target),route=[];while(parents.get(k)){const [prev,a]=parents.get(k);route.push(a);k=prev;}
 w.reset();const previous=[];
 route.reverse().forEach(a=>{previous.push(w.snapshot().state);eq(w.act(a).changed,true)});
 eq(arr(w.snapshot().state),target);eq(w.snapshot().undoCount,map.get(stateKey(target)).distance);
 const paused=w.act({kind:"pause",value:""});eq(paused.changed,false);eq(paused.undoCount,route.length);
 while(previous.length)eq(w.undo().state,previous.pop());
 eq(w.snapshot().state,start.state);
}
console.log({checks,...report.summary});
