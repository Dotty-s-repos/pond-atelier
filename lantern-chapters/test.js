const c=require('./model'),o=require('./oracle.json'),assert=require('node:assert/strict'),crypto=require('node:crypto');
let actions=[...Array.from({length:6},(_,value)=>({type:'page',value})),{type:'follow',value:false},{type:'follow',value:true},...c.modes.map(value=>({type:'range',value})),...['play','tick','sync','reset'].map(type=>({type})),...Array.from({length:31},(_,value)=>({type:'seek',value}))];
let hash=crypto.createHash('sha256'),checks=0,states=0,transitions=0,rejected=0;
const eq=(a,b)=>{assert.deepEqual(a,b);checks++};
for(let page=0;page<6;page++)for(let time=0;time<=30;time++)for(let follow of [false,true])for(let range of c.modes)for(let playing of [false,true]){
 if(follow&&page!==c.chapter(time)||playing&&time===30)continue;states++;
 let s={page,time,follow,range,playing};
 for(let a of actions){
  let {state:n,message}=c.act(s,a);transitions++;hash.update(JSON.stringify([n.page,n.time,n.follow,n.range,n.playing])+'\n');
  if(n.follow)eq(n.page,c.chapter(n.time));if(n.time===30)eq(n.playing,false);
  if(a.type==='page'){eq(n.time,time);eq(n.playing,playing);eq(n.follow,false)}
  if(['seek','sync'].includes(a.type)){let v=a.type==='sync'?c.START[page]:a.value;if(range==='none'||range==='start'&&v!==0){rejected++;eq(n,s);eq(message.startsWith('Seek unavailable'),true)}}
  if(a.type==='range'){eq(n.time,time);eq(n.page,page)}
 }
}
eq(states,o.states);eq(transitions,o.transitions);eq(rejected,o.rejected_seeks);eq(hash.digest('hex'),o.sha256);console.log(checks,'model assertions');
