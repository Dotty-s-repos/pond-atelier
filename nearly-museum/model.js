(function(root,factory){let m=factory();if(typeof module==='object'&&module.exports)module.exports=m;else root.NearlyMuseum=m;})(globalThis,function(){
'use strict';
function validate(story){
 if(!story||typeof story.title!=='string'||typeof story.subtitle!=='string'||typeof story.intro!=='string'||!Array.isArray(story.rooms)||story.rooms.length<1||!story.final)throw Error('Invalid story');
 let ids=new Set();
 for(const [i,room] of [...story.rooms,story.final].entries()){
  if(typeof room.id!=='string'||ids.has(room.id)||typeof room.title!=='string'||typeof room.narration!=='string'||!Array.isArray(room.choices)||room.choices.length<2)throw Error('Invalid room');
  ids.add(room.id);let choices=new Set();
  for(const c of room.choices){
   if(typeof c.id!=='string'||choices.has(c.id)||typeof c.label!=='string'||typeof c.result!=='string')throw Error('Invalid choice');
   choices.add(c.id);
   let required=i===story.rooms.length?['ending']:['exhibit','caption','guest'];
   for(const k of required)if(typeof c[k]!=='string'||!c[k].trim())throw Error('Incomplete choice: '+k);
  }
 }
 return story;
}
function initial(){return {picks:[]};}
function choiceAt(story,index,id){
 let room=index<story.rooms.length?story.rooms[index]:story.final;
 return room?.choices.find(c=>c.id===id);
}
function checkState(story,state){
 if(!state||!Array.isArray(state.picks)||state.picks.length>story.rooms.length+1||state.picks.some((id,i)=>!choiceAt(story,i,id)))throw Error('Invalid story state');
 return state;
}
function select(story,state,id){
 checkState(story,state);
 if(state.picks.length>story.rooms.length||!choiceAt(story,state.picks.length,id))throw Error('Choice unavailable');
 return {picks:[...state.picks,id]};
}
function undo(story,state){checkState(story,state);return {picks:state.picks.slice(0,-1)};}
function view(story,state){
 checkState(story,state);
 let choices=state.picks.map((id,i)=>choiceAt(story,i,id)),curated=choices.slice(0,story.rooms.length);
 const finished=choices.length>story.rooms.length;
 return {
  step:choices.length, total:story.rooms.length+1, finished,
  room:finished?null:(story.rooms[choices.length]||story.final),
  last:choices.length?choices[choices.length-1].result:null,
  exhibits:curated.map(c=>({title:c.exhibit,caption:c.caption})),
  callbacks:finished?curated.map(c=>c.guest):[],
  ending:finished?choices[choices.length-1].ending:null,
  endingText:finished?choices[choices.length-1].result:null
 };
}
return {validate,initial,select,undo,view,checkState};
});
