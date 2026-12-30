(function(root){
"use strict";
const PALETTE=[["Paper","#e8f0f2"],["Blue","#4b80ae"],["Gold","#ecbc67"]];
const key=(q,r)=>q+","+r;
function board(n){let a=[];for(let r=-n;r<=n;r++)for(let q=-n;q<=n;q++)if(Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r))<=n)a.push([q,r]);return a}
const R=4,CELLS=board(R),INDEX=new Map(CELLS.map((p,i)=>[key(...p),i]));
function turn([q,r]){return [-r,q+r]}
function mirror([q,r]){return [q+r,-r]}
function transform(p,j,f){let q=f?mirror(p):p.slice();for(let k=0;k<j;k++)q=turn(q);return q}
function orbit(p,mode){if(!["single","turn","mirror"].includes(mode))throw Error("Invalid mode");let m=new Map(),count=mode==="single"?1:6;for(let f=0;f<(mode==="mirror"?2:1);f++)for(let j=0;j<count;j++){let v=transform(p,j,f);m.set(key(...v),v)}return [...m.values()]}
function groups(cells,mode){let index=new Map(cells.map((p,i)=>[key(...p),i])),seen=new Set(),g=[];for(let i=0;i<cells.length;i++)if(!seen.has(i)){let a=orbit(cells[i],mode).map(p=>index.get(key(...p))).sort((a,b)=>a-b);if(a.some(j=>j===undefined))throw Error("Non-invariant board");a.forEach(j=>seen.add(j));g.push(a)}return g}
function valid(a,cells=CELLS){return Array.isArray(a)&&a.length===cells.length&&Array.from(a).every(v=>Number.isInteger(v)&&v>=0&&v<3)}
function paint(a,i,color,mode){if(!valid(a)||!Number.isInteger(i)||i<0||i>=a.length||!Number.isInteger(color)||color<0||color>2)throw Error("Invalid paint");let b=a.slice(),o=orbit(CELLS[i],mode);for(let p of o)b[INDEX.get(key(...p))]=color;return b}
function analyze(a,cells=CELLS){if(!valid(a,cells))throw Error("Invalid design");let ix=new Map(cells.map((p,i)=>[key(...p),i]));let rot=[],ref=[];for(let f=0;f<2;f++)for(let k=0;k<6;k++)if(cells.every((p,i)=>a[i]===a[ix.get(key(...transform(p,k,f)))]))(f?ref:rot).push(k);return {rot,ref}}
function repair(a,mode,cells=CELLS){if(!valid(a,cells))throw Error("Invalid design");let b=a.slice(),edits=0,ways=1n,ties=0;for(let g of groups(cells,mode)){let c=[0,0,0];g.forEach(i=>c[a[i]]++);let best=Math.max(...c),options=c.map((v,j)=>v===best?j:-1).filter(j=>j>=0);edits+=g.length-best;ways*=BigInt(options.length);if(options.length>1)ties++;g.forEach(i=>b[i]=options[0])}return {cells:b,edits,ways:String(ways),ties}}
function blank(){return CELLS.map(()=>0)}
function preset(which){let a=blank();const mark=(q,r,c,m="turn")=>{a=paint(a,INDEX.get(key(q,r)),c,m)};
 if(which==="swirl"){mark(0,0,2);mark(1,0,1);mark(2,0,1);mark(2,1,1);mark(3,1,2);}
 else if(which==="fern"||which==="torn"){mark(0,0,2,"mirror");mark(1,0,1,"mirror");mark(2,0,1,"mirror");mark(3,0,1,"mirror");mark(4,0,2,"mirror");mark(2,1,1,"mirror");if(which==="torn"){mark(2,-1,0,"single");mark(3,-1,2,"single");mark(-3,1,0,"single")}}
 else if(which!=="blank")throw Error("Unknown preset");return a}
function exportScene(a){if(!valid(a))throw Error("Invalid pattern");return JSON.stringify({format:"snowprint-1",radius:R,cells:a})}
function importScene(s){if(typeof s!=="string"||s.length>4000)throw Error("Pattern text too large");let x=JSON.parse(s);if(!x||x.format!=="snowprint-1"||x.radius!==R||!valid(x.cells))throw Error("Expected a valid snowprint pattern");return x.cells.slice()}
function hexSvg(a){if(!valid(a))throw Error("Invalid pattern");let polygons=CELLS.map(([q,r],i)=>{let x=184+Math.sqrt(3)*22*(q+r/2),y=172+1.5*22*r;let pts=Array.from({length:6},(_,j)=>{let t=(60*j-30)*Math.PI/180;return (x+21*Math.cos(t)).toFixed(2)+","+(y+21*Math.sin(t)).toFixed(2)}).join(" ");return '<polygon points="'+pts+'" fill="'+PALETTE[a[i]][1]+'" stroke="#91a3b1" stroke-width="1.2"/>'}).join("");
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 368 344" width="368" height="344" aria-hidden="true"><rect width="368" height="344" rx="18" fill="#f8fbfc"/>'+polygons+'</svg>'}
const api={PALETTE,R,CELLS,INDEX,key,board,turn,mirror,transform,orbit,groups,valid,paint,analyze,repair,blank,preset,exportScene,importScene,hexSvg};
if(typeof module==="object")module.exports=api;else root.Snow=api;
})(typeof window==="undefined"?globalThis:window);
