'use strict';
const Repair=(()=>{
 const L=typeof module!=='undefined'?require('./model.js'):Lantern;
 const symbols='CAT',groups=L.classes(7,'eight');
 const valid=b=>Array.isArray(b)&&b.length===49&&b.every(x=>[0,1,2].includes(x));
 const decode=s=>{const a=s.toUpperCase().replace(/\s/g,'');if(!/^[CAT]{49}$/.test(a))throw Error('Expected 49 C/A/T letters.');return [...a].map(x=>symbols.indexOf(x))};
 const encode=b=>b.map(x=>symbols[x]).join('');
 function solve(b){
  if(!valid(b))throw Error('Invalid window');
  const choices=groups.map(cells=>{
   const counts=[0,0,0];cells.forEach(i=>counts[b[i]]++);
   const max=Math.max(...counts),allowed=counts.map((x,i)=>x===max?i:-1).filter(x=>x>=0);
   return {cells,counts,allowed,cost:cells.length-max};
  });
  return {choices,minimum:choices.reduce((sum,o)=>sum+o.cost,0),count:choices.reduce((num,o)=>num*o.allowed.length,1)};
 }
 function solution(b,r=solve(b),rank=0){
  if(!Number.isInteger(rank)||rank<0||rank>=r.count)throw Error('Invalid repair index');
  const next=b.slice(),picked=[];
  for(const o of r.choices){const c=o.allowed[rank%o.allowed.length];rank=Math.floor(rank/o.allowed.length);picked.push(c);o.cells.forEach(i=>next[i]=c)}
  return {next,picked,changed:next.map((c,i)=>c!==b[i]?i:-1).filter(x=>x>=0)};
 }
 return {decode,encode,solve,solution};
})();
if(typeof module!=='undefined')module.exports=Repair;
