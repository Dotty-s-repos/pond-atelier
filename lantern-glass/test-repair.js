const fs=require('node:fs'),assert=require('node:assert/strict'),R=require('./repair.js'),L=require('./model.js'),oracle=require('./repair-oracle.json');
let checks=0,repairs=0;
const eq=(a,b)=>{assert.deepEqual(a,b);checks++};
for(const f of oracle.fixtures){
 let b=R.decode(f.board),r=R.solve(b);eq(r.minimum,f.minimum);eq(r.count,f.count);
 const actual=[];
 for(let i=0;i<r.count;i++){
  const p=R.solution(b,r,i);eq(p.changed.length,r.minimum);eq(L.symmetry(p.next,7,'eight'),true);eq(R.solve(p.next).minimum,0);
  actual.push(R.encode(p.next));repairs++;
 }
 eq(actual.sort(),f.solutions);
}
const first=oracle.fixtures.slice(0,4).map(({name,board,minimum,count})=>({name,board,minimum,count}));
fs.writeFileSync('presets.json',JSON.stringify(first,null,2)+'\n');
console.log({fixtures:oracle.fixtures.length,candidatesCompared:oracle.fixtures.length*oracle.candidate_count,repairs,checks,presets:first});
