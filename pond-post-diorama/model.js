(function(root){
"use strict";
const N=8,H=7,S=N*N*H;
const MATERIALS=[["Empty","#ffffff"],["Grass","#72a875"],["Water","#70b8c9"],["Path","#ecd5a5"],["Wood","#96634a"],["Roof","#bd5965"],["Lantern","#ffe081"],["Stone","#9b9ca9"],["Leaf","#537b56"],["Frog","#91cf63"]];
const idx=(x,y,z)=>x+N*(y+N*z),inside=(x,y,z)=>[x,y].every(q=>Number.isInteger(q)&&q>=0&&q<N)&&Number.isInteger(z)&&z>=0&&z<H;
const blank=()=>Array(S).fill(0);
function get(a,x,y,z){return inside(x,y,z)?a[idx(x,y,z)]:0}
function valid(a){return Array.isArray(a)&&a.length===S&&Array.from(a).every((x)=>Number.isInteger(x)&&x>=0&&x<MATERIALS.length)}
function set(a,x,y,z,m){if(!valid(a)||!inside(x,y,z)||!Number.isInteger(m)||m<0||m>=MATERIALS.length)throw Error("Invalid tile");let b=a.slice();b[idx(x,y,z)]=m;return b}
function cottage(){
 let a=blank(),put=(x,y,z,m)=>{a[idx(x,y,z)]=m};
 for(let x=0;x<N;x++)for(let y=0;y<N;y++){let pond=y>=4&&x>=1&&x<=5;put(x,y,0,pond?2:1)}
 for(let x=0;x<=6;x++)put(x,3,0,3);
 for(let y=3;y<=7;y++)put(6,y,0,3);
 for(let x=1;x<=4;x++)for(let y=0;y<=2;y++)for(let z=1;z<=3;z++){
   let wall=x===1||x===4||y===0||y===2;
   if(wall&&!(y===2&&x===2&&z<3))put(x,y,z,x===1&&y===1&&z===2||x===4&&y===1&&z===2?6:4);
 }
 for(let y=0;y<=2;y++)for(let x=1;x<=4;x++)put(x,y,4,5);
 for(let y=0;y<=2;y++)for(let x=2;x<=3;x++)put(x,y,5,5);
 put(3,0,6,7);
 // Pond stepping stones, two wooden posts, frog sculpture, and tiny lily islands.
 for(let x=1;x<=5;x++)put(x,5,1,3);
 for(let y of [3,7]){put(7,y,1,4);put(7,y,2,4);put(7,y,3,6)}
 for(let [x,y] of [[1,7],[4,7]])put(x,y,1,8);
 for(let x=2;x<=3;x++)for(let y=6;y<=7;y++)put(x,y,1,9);
 put(2,6,2,9);put(3,6,2,9);put(2,6,3,6);put(3,6,3,6);
 for(let [x,y] of [[0,0],[7,0]]){put(x,y,1,4);put(x,y,2,8);put(x,y,3,8)}
 return a;
}
function rotate(x,y,k){switch(k){case 0:return [x,y];case 1:return [N-1-y,x];case 2:return [N-1-x,N-1-y];case 3:return [y,N-1-x];default:throw Error("Invalid view")}}
function unrotate(u,v,k){return rotate(u,v,(4-k)%4)}
const FACE_SIDES=[
 {id:"east",dir:[1,0,0],vertices:[[1,0,0],[1,0,1],[1,1,1],[1,1,0]]},
 {id:"south",dir:[0,1,0],vertices:[[0,1,0],[1,1,0],[1,1,1],[0,1,1]]},
 {id:"top",dir:[0,0,1],vertices:[[0,0,1],[0,1,1],[1,1,1],[1,0,1]]}
];
function faces(a,k){
 if(!valid(a)||!Number.isInteger(k)||k<0||k>3)throw Error("Invalid scene");
 let cells=[];for(let z=0;z<H;z++)for(let y=0;y<N;y++)for(let x=0;x<N;x++){let m=get(a,x,y,z);if(m){let [u,v]=rotate(x,y,k);cells.push({u,v,z,m,x,y})}}
 cells.sort((a,b)=>a.u+a.v+a.z-b.u-b.v-b.z||a.z-b.z||a.v-b.v||a.u-b.u);
 let f=[];
 for(const c of cells)for(const side of FACE_SIDES){
  let [du,dv,dz]=side.dir,[nx,ny]=unrotate(c.u+du,c.v+dv,k);
  if(get(a,nx,ny,c.z+dz))continue;
  f.push({x:c.x,y:c.y,z:c.z,m:c.m,side:side.id,points:side.vertices.map(([i,j,l])=>[c.u+i,c.v+j,c.z+l])});
 }
 return f;
}
function projection([u,v,z]){return [252+26*(u-v),240+13*(u+v)-26*z]}
function svg(a,k,light){
 let fill=(m,side)=>{let rgb=MATERIALS[m][1].slice(1).match(/../g).map(x=>parseInt(x,16));let fac={top:1.0,east:.79,south:.62}[side];if(light==="dusk")fac*=.78;if(light==="dusk"&&m===6)fac=1;return "#"+rgb.map(x=>Math.round(x*fac).toString(16).padStart(2,"0")).join("")};
 let poly=faces(a,k).map(f=>'<polygon points="'+f.points.map(p=>projection(p).join(",")).join(" ")+'" fill="'+fill(f.m,f.side)+'" stroke="#26323c" stroke-opacity=".35" stroke-width=".65" stroke-linejoin="round"/>').join("");
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 504 470" aria-hidden="true"><rect width="504" height="470" rx="20" fill="'+(light==="dusk"?"#222638":"#e7f0ee")+'"/><path d="M252 234 L470 343 L252 452 L34 343 Z" fill="'+(light==="dusk"?"#40465a":"#bdcfc7")+'"/>'+poly+'</svg>';
}
function exportScene(a){if(!valid(a))throw Error("Invalid scene");return JSON.stringify({format:"pond-post-1",width:N,depth:N,height:H,cells:a})}
function importScene(s){if(typeof s!=="string"||s.length>16000)throw Error("Scene too large");let o=JSON.parse(s);if(!o||o.format!=="pond-post-1"||o.width!==N||o.depth!==N||o.height!==H||!valid(o.cells))throw Error("Expected a Pond Post scene with valid materials");return o.cells.slice()}
const stats=a=>{let c=Array(MATERIALS.length).fill(0);a.forEach(m=>c[m]++);return c};
const api={N,H,S,MATERIALS,idx,get,inside,blank,valid,set,cottage,rotate,unrotate,faces,projection,svg,exportScene,importScene,stats};
if(typeof module!=="undefined")module.exports=api;else root.Pond=api;
})(typeof window==="undefined"?globalThis:window);
