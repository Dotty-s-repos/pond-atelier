'use strict';
const assert=require('node:assert/strict'),m=require('./model.js'),art=require('./art/frog.json');
let checks=0;
function eq(a,b){assert.deepStrictEqual(a,b);checks++;}
function throws(f){assert.throws(f);checks++;}
const {w,h,n}=m.validate(art.frames),rows=m.encode(art.frames);
eq([w,h,n],[32,24,4]);
for(let k=0;k<n;k++){
  eq(m.recover(rows,n,k),art.frames[k]);
  const masked=m.mask(rows,n,k);
  for(let y=0;y<h;y++)for(let x=0;x<w*n;x++)eq(masked[y][x],x%n===k?art.frames[k][y][Math.floor(x/n)]:'#');
}
// Deterministic synthetic rasters exercise rectangular dimensions,
// all phases, all lane counts, and a range of symbols.
let seed=0xa5c31d2f;
const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;};
for(let n=2;n<=6;n++)for(let w=1;w<=16;w++)for(let h=1;h<=8;h++){
  const frames=Array.from({length:n},()=>Array.from({length:h},()=>Array.from({length:w},()=>String.fromCharCode(65+(rnd()>>>24)%26)).join('')));
  const enc=m.encode(frames);
  for(let k=0;k<n;k++){
    eq(m.recover(enc,n,k),frames[k]);
    const mask=m.mask(enc,n,k,'!');
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      eq(enc[y][x*n+k],frames[k][y][x]);
      eq(mask[y].slice(x*n,x*n+n),'!'.repeat(k)+frames[k][y][x]+'!'.repeat(n-k-1));
    }
  }
}
for(const bad of [[],[['a']],[['a'],['ab']],[['a','b'],['c']],[[1],[1]],[['\n'],['x']],[['a'.repeat(65)],['a'.repeat(65)]],Array(7).fill(['a'])])throws(()=>m.encode(bad));
for(const k of [-1,4,1.5,NaN])throws(()=>m.mask(rows,n,k));
for(const bad of [[],['abc'],['aaaa','ab'],['a\nbc']])throws(()=>m.recover(bad,4,0));
throws(()=>m.mask(rows,n,0,'xx'));throws(()=>m.svg(['a'],{a:'red'}));throws(()=>m.svg(['a'],{a:'#ff0000'},0));
console.log(checks+' assertions passed');
