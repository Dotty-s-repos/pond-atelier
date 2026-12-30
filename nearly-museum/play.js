'use strict';
const readline=require('node:readline/promises'),story=require('./story.json'),m=require('./model.js');
m.validate(story);
const input=readline.createInterface({input:process.stdin,output:process.stdout});
let state=m.initial();
async function run(){
 console.log('\n'+story.title+'\n'+story.subtitle+'\n\n'+story.intro);
 try{
 while(true){
  let v=m.view(story,state);
  if(v.finished){
   console.log('\n'+v.ending.toUpperCase()+'\n'+v.endingText);
   console.log('\nOn the way out:');v.callbacks.forEach(c=>console.log(' • '+c));
   console.log('\nYour catalogue:');v.exhibits.forEach(e=>console.log(' • '+e.title+' — '+e.caption));
   const a=(await input.question('\n[U]ndo final choice, [R]estart, [Q]uit: ')).trim().toLowerCase();
   if(a==='q')break;if(a==='u')state=m.undo(story,state);if(a==='r'){state=m.initial();console.log(story.intro);}continue;
  }
  if(v.last)console.log('\n'+v.last);
  console.log('\n'+v.room.title.toUpperCase()+'\n'+v.room.narration);
  v.room.choices.forEach((c,i)=>console.log(' '+(i+1)+'. '+c.label));
  const a=(await input.question('\nChoose 1–'+v.room.choices.length+' ([U]ndo, [R]estart, [Q]uit): ')).trim().toLowerCase();
  if(a==='q')break;
  if(a==='u'){state=m.undo(story,state);continue;}
  if(a==='r'){state=m.initial();console.log(story.intro);continue;}
  let i=Number(a)-1;if(/^\d+$/.test(a)&&Number.isInteger(i)&&v.room.choices[i])state=m.select(story,state,v.room.choices[i].id);else console.log('Stub politely requests one of the listed options.');
 }
 }finally{input.close();}
}
run().catch(e=>{console.error(e.message);process.exitCode=1;});
