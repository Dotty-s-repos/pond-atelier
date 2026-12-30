const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),c=require('./model'),chap=require('./chapters.json');
let checks=0;const eq=(a,b)=>{assert.deepEqual(a,b);checks++};
class Node{
 constructor(){this.children=[];this.attrs={};this.events={};this.value='';this.textContent='';this.className='';this.disabled=false;this.checked=false;this.innerHTML=''}
 append(n){this.children.push(n)}setAttribute(k,v){this.attrs[k]=String(v)}removeAttribute(k){delete this.attrs[k]}
 addEventListener(k,v){this.events[k]=v}click(){if(!this.disabled)this.events.click?.({target:this})}
 fire(k,v){if(typeof v==='boolean')this.checked=v;else this.value=String(v);this.events[k]?.({target:this})}
}
let nodes={},get=id=>nodes[id]??=new Node(),timers=new Map(),counter=0;
let page=fs.readFileSync('read.html','utf8');
let ctx=vm.createContext({document:{getElementById:get,createElement:()=>new Node()},setInterval:(fn,ms)=>{eq(ms,1000);let id=++counter;timers.set(id,fn);return id},clearInterval:id=>timers.delete(id)});
for(let m of page.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(m[1],ctx);
let state=c.initial();
function verify(){
 let ch=chap[state.page],cp=c.chapter(state.time);
 eq(get('title').textContent,ch.title);eq(get('prose').textContent,ch.text);eq(get('caption').textContent,ch.caption);
 eq(get('art').innerHTML,fs.readFileSync(ch.kind+'.svg','utf8'));eq(get('reader-num').textContent,'Page '+(state.page+1)+' of 6');
 eq(get('chapters').children.map(b=>b.attrs['aria-current']==='page'),chap.map((_,i)=>i===state.page));
 eq(get('ticks').children.map(b=>b.className),chap.map((_,i)=>i===cp?'now':''));
 eq(get('time').textContent,state.time+' / 30 s · clock page '+(cp+1));eq(get('seek').value,String(state.time));eq(get('follow').checked,state.follow);eq(get('range-mode').value,state.range);
 eq(get('play').disabled,state.time===30);eq(get('play').textContent,state.playing?'Pause clock':'Play clock');eq(get('prev').disabled,state.page===0);eq(get('next').disabled,state.page===5);eq(timers.size,Number(state.playing));
}
function action(a,fire){let r=c.act(state,a);fire();state=r.state;verify();if(r.message)eq(get('status').textContent,r.message)}
const reset=()=>action({type:'reset'},()=>get('reset').click());
const setRange=value=>action({type:'range',value},()=>get('range-mode').fire('change',value));
const setFollow=value=>action({type:'follow',value},()=>get('follow').fire('change',value));
const seek=value=>action({type:'seek',value},()=>get('seek').fire('input',value));
const select=value=>action({type:'page',value},()=>get('chapters').children[value].click());
const sync=()=>action({type:'sync'},()=>get('sync').click());
const play=()=>action({type:'play'},()=>get('play').click());
const tick=()=>action({type:'tick'},()=>[...timers.values()].forEach(f=>f()));
verify();
for(let range of c.modes){
 for(let i=0;i<6;i++){
  reset();select(i);setRange(range);sync();
  for(let t=0;t<=30;t++)seek(t);
  setFollow(true);seek(14);select((i+3)%6);
  if(state.time<30){play();for(let k=0;k<32&&state.playing;k++)tick();}
  reset();
 }
}
reset();play();for(let i=0;i<30;i++)tick();eq(timers.size,0);
reset();action({type:'page',value:1},()=>get('next').click());action({type:'page',value:0},()=>get('prev').click());
setRange('none');select(5);sync();eq(state.time,0);eq(state.page,5);eq(state.playing,false);play();tick();eq(state.page,5);eq(state.time,1);play();eq(timers.size,0);setFollow(true);eq(state.page,0);reset();
console.log(checks,'mock DOM assertions');
