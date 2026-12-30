'use strict';
const assert=require('node:assert/strict'),m=require('./model.js'),s=require('./story.json');
m.validate(s);
let checks=0,leaves=[],prefixes=0;
function eq(a,b){assert.deepStrictEqual(a,b);checks++;}
function throws(f){assert.throws(f);checks++;}
function walk(state,expected){
 prefixes++;let v=m.view(s,state);
 eq(state.picks,expected.map(x=>x.id));eq(v.step,expected.length);
 eq(v.exhibits,expected.slice(0,s.rooms.length).map(c=>({title:c.exhibit,caption:c.caption})));
 eq(v.last,expected.at(-1)?.result??null);
 if(v.finished){
  eq(v.ending,expected.at(-1).ending);eq(v.endingText,expected.at(-1).result);
  eq(v.callbacks,expected.slice(0,-1).map(c=>c.guest));
  eq(v.room,null);throws(()=>m.select(s,state,'anything'));leaves.push(JSON.stringify([v.exhibits,v.callbacks,v.ending]));
  return;
 }
 let room=[...s.rooms,s.final][expected.length];eq(v.room.id,room.id);
 throws(()=>m.select(s,state,'not-a-choice'));
 for(const c of room.choices){
  let next=m.select(s,state,c.id);
  eq(state.picks,expected.map(x=>x.id));eq(m.undo(s,next),state);
  walk(next,[...expected,c]);
 }
}
walk(m.initial(),[]);
eq(leaves.length,243);eq(new Set(leaves).size,243);
eq(prefixes,364);
for(const invalid of [null,{}, {picks:['missing']},{picks:['honest','map']},{picks:'honest'}, {picks:['honest','boat','loan','plant','open','again']}])throws(()=>m.view(s,invalid));
console.log(checks+' assertions; '+prefixes+' reachable prefixes; '+leaves.length+' distinct completed gallery + ending combinations.');
