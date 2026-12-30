"use strict";
const S=require("./model.js"),A=require("node:assert/strict");let n=0;
const eq=(a,b)=>{n++;A.deepEqual(a,b)},ok=v=>{n++;A.ok(v)};
function maps(cells,mode){
 let ix=new Map(cells.map((p,i)=>[p.join(","),i])),out=[];
 let cube=(p,k,rev)=>{let u=[p[0],p[1],-p[0]-p[1]];if(rev)u=[-u[2],-u[1],-u[0]];let sign=k%2?-1:1;return [sign*u[k%3],sign*u[(k+1)%3]]};
 for(let rev=0;rev<(mode==="mirror"?2:1);rev++)for(let k=0;k<(mode==="single"?1:6);k++)out.push(cells.map(p=>ix.get(cube(p,k,rev).join(","))));
 return out;
}
function partitions(cells,mode){let m=maps(cells,mode),out=[],remain=new Set(cells.map((_,i)=>i));while(remain.size){let i=remain.values().next().value;let o=[...new Set(m.map(x=>x[i]))].sort((a,b)=>a-b);o.forEach(j=>remain.delete(j));out.push(o)}return out}
function allPatterns(cells,mode){let g=partitions(cells,mode),out=[];for(let code=0;code<3**g.length;code++){let b=[],k=code;for(let part of g){let c=k%3;k=Math.floor(k/3);part.forEach(i=>b[i]=c)}out.push(b)}return out}
function brute(a,patterns){let best=1e8,ways=0;for(let b of patterns){let d=a.reduce((s,v,i)=>s+(v!==b[i]),0);if(d<best){best=d;ways=1}else if(d===best)ways++}return [best,String(ways)]}
for(let r=0;r<=4;r++){let cells=S.board(r);eq(cells.length,1+3*r*(r+1));for(let mode of ["single","turn","mirror"]){eq(S.groups(cells,mode),partitions(cells,mode));for(let i=0;i<cells.length;i++){let direct=[...new Set(maps(cells,mode).map(x=>x[i]))].sort((a,b)=>a-b);eq(S.orbit(cells[i],mode).map(p=>cells.findIndex(x=>x.join(",")===p.join(","))).sort((a,b)=>a-b),direct);}}}
let exhaustive=0;
for(let r of [1,2]){let c=S.board(r),turn=allPatterns(c,"turn"),mirror=allPatterns(c,"mirror");
 for(let code=0;code<(r===1?3**c.length:512);code++){
  let x=code,a=[];for(let i=0;i<c.length;i++){if(r===1){a.push(x%3);x=Math.floor(x/3)}else{x=(Math.imul(x+1,1664525)+1013904223)>>>0;a.push(x%3)}}
  for(let [mode,patterns] of [["turn",turn],["mirror",mirror]]){
   let v=S.repair(a,mode,c);eq([v.edits,v.ways],brute(a,patterns));eq(a.reduce((s,b,i)=>s+(b!==v.cells[i]),0),v.edits);ok(patterns.some(b=>b.every((x,i)=>x===v.cells[i])));exhaustive++;
  }
 }
}
for(let name of ["swirl","fern","torn","blank"]){let a=S.preset(name),sym=S.analyze(a);let m=maps(S.CELLS,"mirror");eq(sym.rot,m.slice(0,6).flatMap((x,j)=>x.every((t,i)=>a[i]===a[t])?[j]:[]));eq(sym.ref,m.slice(6).flatMap((x,j)=>x.every((t,i)=>a[i]===a[t])?[j]:[]));eq(S.importScene(S.exportScene(a)),a);for(let mode of ["turn","mirror"]){let v=S.repair(a,mode);let g=partitions(S.CELLS,mode);let dist=0,ways=1;for(let part of g){let counts=[0,1,2].map(k=>part.filter(i=>a[i]===k).length),max=Math.max(...counts);dist+=part.length-max;ways*=counts.filter(k=>k===max).length;ok(part.every(i=>v.cells[i]===v.cells[part[0]]))}eq(v.edits,dist);eq(v.ways,String(ways));}}
for(let i=0;i<61;i++)for(let c=0;c<3;c++)for(let mode of ["single","turn","mirror"]){let a=S.blank(),b=S.paint(a,i,c,mode),o=new Set(maps(S.CELLS,mode).map(x=>x[i]));eq(b,a.map((v,j)=>o.has(j)?c:v));ok(a.every(v=>v===0));}
for(let x of ["{}","null","[]","{bad",S.exportScene(S.blank()).replace('"radius":4','"radius":6')," ".repeat(4001)]){n++;A.throws(()=>S.importScene(x))}
for(let a of [Array(61),Array(61).fill(3),Array(60).fill(0)]){ok(!S.valid(a));n++;A.throws(()=>S.exportScene(a))}
eq(S.repair(S.preset("swirl"),"mirror").ways,"4");eq(S.repair(S.preset("swirl"),"mirror").edits,12);eq(S.repair(S.preset("torn"),"mirror").edits,2);
console.log(n+" symmetry/repair assertions; "+exhaustive+" brute-force nearest-design comparisons");
