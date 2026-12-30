(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory();else root.ThreePlaces=factory()})(globalThis,function(){
"use strict";
const places=Object.freeze(["bank","sill","alcove"]);
const initial=Object.freeze({frog:"sill",cushion:"sill",lantern:"alcove",weather:"clear",awning:"folded"});
const actions=Object.freeze([
 ...["cushion","lantern","invite"].flatMap(kind=>places.map(value=>Object.freeze({kind,value}))),
 ...["clear","rain"].map(value=>Object.freeze({kind:"weather",value})),
 ...["folded","spread"].map(value=>Object.freeze({kind:"awning",value})),
 Object.freeze({kind:"pause",value:""})
]);
const valid=s=>s&&Object.keys(initial).every(k=>Object.hasOwn(s,k))&&places.includes(s.frog)&&places.includes(s.cushion)&&places.includes(s.lantern)&&["clear","rain"].includes(s.weather)&&["folded","spread"].includes(s.awning);
const key=s=>[s.frog,s.cushion,s.lantern,s.weather,s.awning].join("/");
const canInvite=(s,place)=>{
 if(place===s.frog)return true;
 if(place==="sill")return true;
 if(place==="bank")return s.weather==="clear"||s.awning==="spread";
 if(place==="alcove")return s.lantern==="alcove"||s.cushion==="alcove";
 return false;
};
function describe(s){
 if(!valid(s))throw Error("Invalid room");
 const outside=s.weather==="rain"?"Rain dots the pond.":"The pond reflects a clear sky.";
 const roof=s.awning==="spread"?"The bank's little awning is spread.":"The bank's little awning is folded.";
 return outside+" "+roof+" Fern is at the "+s.frog+". The cushion is at the "+s.cushion+"; the lantern is at the "+s.lantern+".";
}
function step(s,a){
 if(!valid(s)||!a||!actions.some(o=>o.kind===a.kind&&o.value===a.value))throw Error("Invalid room action");
 const next={...s};let message="";
 if(a.kind==="pause")message="A little quiet. Nothing needs to change.";
 else if(a.kind==="invite"){
  if(a.value===s.frog)message="Fern is already at the "+a.value+". You can sit together here.";
  else if(!canInvite(s,a.value)){
   if(a.value==="bank")message="Fern stays where they are and watches the rain. You could spread the bank awning, or just stay together here.";
   else message="Fern stays where they are. The unlit alcove might feel cozier with the cushion or lantern, but there's no hurry.";
  }else{next.frog=a.value;message="Fern hops to the "+a.value+(next.cushion===a.value?" and settles on the cushion.":".")}
 }else{
  next[a.kind]=a.value;
  if(a.kind==="weather")message=a.value==="rain"?(s.weather==="rain"?"The gentle rain continues.":"A gentle rain falls."):(s.weather==="clear"?"The sky remains clear.":"The sky clears.");
  else if(a.kind==="awning")message=s.awning===a.value?"The little awning is already "+a.value+".":a.value==="spread"?"The little awning opens.":"The little awning folds away.";
  else message="The "+a.kind+(s[a.kind]===a.value?" stays at the ":" is now at the ")+a.value+".";
 }
 const changed=key(next)!==key(s);
 return Object.freeze({state:Object.freeze(next),changed,message});
}
function session(){
 let state={...initial},history=[];
 const snapshot=()=>Object.freeze({state:Object.freeze({...state}),undoCount:history.length});
 function act(action){
  const r=step(state,action);
  if(r.changed){history.push({...state});state={...r.state}}
  return Object.freeze({...snapshot(),changed:r.changed,message:r.message});
 }
 function undo(){
  if(!history.length)return Object.freeze({...snapshot(),changed:false,message:"Nothing to undo. You can stay here."});
  state=history.pop();return Object.freeze({...snapshot(),changed:true,message:"Restored the previous arrangement."});
 }
 function reset(){state={...initial};history=[];return Object.freeze({...snapshot(),message:"A fresh visit."})}
 return {snapshot,act,undo,reset};
}
return {places,initial,actions,key,step,canInvite,describe,session};
});
