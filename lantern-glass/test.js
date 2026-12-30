const assert=require('node:assert/strict'),L=require('./model.js'),oracle=require('./oracle.json');
let checks=0,coords=0,patternCount=0,journeys=0;
const eq=(a,b)=>{assert.deepEqual(a,b);checks++};
for(const {n,mode,orbits,groups,sizes} of oracle){
  const c=L.classes(n,mode);eq(c.length,groups);eq(Object.fromEntries([...new Set(c.map(x=>x.length))].map(k=>[k,c.filter(x=>x.length===k).length])),sizes);
  for(let i=0;i<n*n;i++){eq(L.orbit(n,i,mode),orbits[i]);coords++;for(const j of orbits[i])eq(L.orbit(n,j,mode),orbits[i])}
  if(n===7){
    // Exhaust all color arrangements inside each distinct orbit; use independently generated targets.
    for(const o of [...new Set(orbits.map(x=>x.join(',')))].map(x=>x.split(',').map(Number))){
      for(let k=0;k<3**o.length;k++){
        const b=Array(n*n).fill(0);o.forEach((i,j)=>b[i]=Math.floor(k/3**j)%3);
        for(let color=0;color<3;color++){
          const r=L.paint(b,n,o[0],mode,color),expected=b.map((v,i)=>o.includes(i)?color:v);
          eq(r.next,expected);eq(r.changed,o.filter(i=>b[i]!==color));
          eq(L.paint(r.next,n,o[0],mode,color).changed,[]);patternCount++;
        }
      }
    }
    console.log(mode,groups,sizes,'symmetric boards',String(3n**BigInt(groups)));
  }
}
// A deterministic reference journal using copied snapshots and independent target closure.
let seed=1519;function rng(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m}
const n=7,src=oracle.filter(o=>o.n===n);
for(let trial=0;trial<120;trial++){
  const j=L.journal(n);let b=Array(n*n).fill(0),past=[],future=[];
  for(let k=0;k<140;k++){
    const action=rng(5);let next=b.slice();
    if(action<2){const i=rng(n*n),mode=rng(4),color=rng(3);src[mode].orbits[i].forEach(z=>next[z]=color);j.paint(i,src[mode].mode,color)}
    else if(action===2){next.fill(0);j.clear()}
    if(action<3){if(b.some((v,i)=>v!==next[i])){past.push(b);b=next;future=[]}}
    else if(action===3){eq(j.undo(),past.length>0);if(past.length){future.push(b);b=past.pop()}}
    else {eq(j.redo(),future.length>0);if(future.length){past.push(b);b=future.pop()}}
    eq(j.board,b);eq(j.undos,past.length);eq(j.redos,future.length);journeys++;
    for(const {mode,orbits} of src)eq(L.symmetry(b,n,mode),orbits.every((o,i)=>o.every(x=>b[x]===b[i])));
  }
}
console.log({checks,coords,patternCount,journeys});
