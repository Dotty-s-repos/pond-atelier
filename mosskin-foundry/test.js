'use strict';
const m=require('./model.js'),assert=require('assert/strict'),crypto=require('crypto');
let checks=0;function eq(a,b){assert.deepEqual(a,b);checks++}function ok(a){assert.ok(a);checks++}
const all=m.cartesian(),codes=new Set(),pictures=new Set();let disconnected=0,collisions=0,minPixels=Infinity,maxPixels=0;const pixelVariants=new Map();
function rgba(s){return s.pixels.map(c=>s.palette[c]).join(',')}
function connected(pixels){
 const marked=new Set(pixels.flatMap((v,i)=>v?[i]:[]));let start=marked.values().next().value;let todo=[start];marked.delete(start);
 while(todo.length){const i=todo.pop(),x=i%32,y=i>>5;for(const j of [x>0?i-1:-1,x<31?i+1:-1,y>0?i-32:-1,y<31?i+32:-1])if(marked.delete(j))todo.push(j)}
 return marked.size===0;
}
for(const g of all){
 const code=m.encode(g);eq(m.decode(code),g);codes.add(code);
 const s=m.render(Object.freeze([...g]));eq([s.width,s.height,s.pixels.length],[32,32,1024]);
 const occupied=s.pixels.filter(Boolean).length;minPixels=Math.min(minPixels,occupied);maxPixels=Math.max(maxPixels,occupied);
 ok(s.pixels.every(c=>Number.isInteger(c)&&c>=0&&c<=5));ok(s.pixels.slice(0,32).every(c=>!c));ok(s.pixels.slice(-32).every(c=>!c));
 for(let y=0;y<32;y++)for(let x=0;x<16;x++)eq(s.pixels[y*32+x],s.pixels[y*32+31-x]);
 if(!connected(s.pixels))disconnected++;
 const signature=crypto.createHash('sha256').update(rgba(s)).digest('hex');if(pictures.has(signature))collisions++;pictures.add(signature);
 if(g[5]===0)pixelVariants.set(code.slice(0,5),s.pixels.join(''));
 // Independently reconstruct every SVG row from emitted rect spans.
 const pixels=Array(1024).fill(0),svg=m.svg(g,3);ok(svg.includes('width="96" height="96"'));
 for(const match of svg.matchAll(/<rect x="(\d+)" y="(\d+)" width="(\d+)" height="1" fill="(#[0-9a-f]{6})"\/>/g)){
  let [,x,y,w,color]=match;x=Number(x);y=Number(y);w=Number(w);let c=s.palette.indexOf(color);ok(x>=0&&y>=0&&x+w<=32&&y<32&&c>0);
  for(let j=x;j<x+w;j++){eq(pixels[y*32+j],0);pixels[y*32+j]=c}
 }
 eq(pixels,s.pixels);
}
eq(all.length,3456);eq(codes.size,3456);eq(collisions,0);eq(new Set(pixelVariants.values()).size,576);eq(disconnected,0);
let mutationByGene=Array(6).fill(0);let parental=Array(6).fill(0);
for(let i=0;i<4096;i++){
 const a=all[i%all.length],b=all[(i*173+19)%all.length],seed=(i*2654435761)>>>0;
 const a0=[...a],b0=[...b];
 let base=m.breed(a,b,seed,false),plus=m.breed(a,b,seed,true);
 eq(base.sources,plus.sources);eq(base.genome,plus.inherited);eq(plus,m.breed(a,b,seed,true));eq(a,a0);eq(b,b0);
 for(let j=0;j<6;j++){eq(base.genome[j],(base.sources[j]?b:a)[j]);parental[j]+=base.sources[j]}
 eq(plus.genome.filter((v,j)=>v!==base.genome[j]).length,1);const {index,before,after}=plus.mutation;
 eq(before,base.genome[index]);eq(after,plus.genome[index]);mutationByGene[index]++;
 eq(m.decode(m.encode(plus.genome)),plus.genome);eq(m.fromSeed(seed),m.fromSeed(seed));eq(m.encode(m.decode(m.encode(m.fromSeed(seed)))),m.encode(m.fromSeed(seed)));
}
for(let bad of ['','00000','0000000','999999','-00000','00000a','000006','000030',0]){assert.throws(()=>m.decode(bad));checks++}
for(let bad of [-1,4294967296,1.4,NaN,'1']){assert.throws(()=>m.fromSeed(bad));checks++}
let sparse=Array(6).fill(0);delete sparse[0];sparse.extra=0;assert.throws(()=>m.encode(sparse));checks++;
for(const c of [0,33,1.2]){assert.throws(()=>m.svg([0,0,0,0,0,0],c));checks++}
console.log(JSON.stringify({checks,genomes:all.length,distinctPictures:pictures.size,shapePatterns:pixelVariants.size,disconnected,collisions,minPixels,maxPixels,parental,mutationByGene},null,2));
