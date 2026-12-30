"use strict";
const assert=require("node:assert/strict"),P=require("./model.js");let checks=0;
const eq=(a,b)=>{checks++;assert.deepEqual(a,b)},ok=a=>{checks++;assert.ok(a)};
const directions=[[[1,0,0],[0,1,0]],[[0,-1,0],[1,0,0]],[[-1,0,0],[0,-1,0]],[[0,1,0],[-1,0,0]]];
for(let k=0;k<4;k++)for(let y=0;y<P.N;y++)for(let x=0;x<P.N;x++){
 let q=P.rotate(x,y,k);eq(P.unrotate(...q,k),[x,y]);eq(P.rotate(...P.rotate(...P.rotate(...P.rotate(x,y,1),1),1),1),[x,y]);}
function check(a){
 for(let k=0;k<4;k++){
  const expect=[];for(let z=0;z<P.H;z++)for(let y=0;y<P.N;y++)for(let x=0;x<P.N;x++){
   let m=a[z*64+y*8+x];if(!m)continue;
   const ds=[...directions[k],[0,0,1]];ds.forEach(([dx,dy,dz],i)=>{
    let X=x+dx,Y=y+dy,Z=z+dz;if(X<0||X>=8||Y<0||Y>=8||Z<0||Z>=7||!a[Z*64+Y*8+X])expect.push([x,y,z,m,["east","south","top"][i]].join("/"));
   })
  }
  const f=P.faces(a,k);eq(f.map(x=>[x.x,x.y,x.z,x.m,x.side].join("/")).sort(),expect.sort());
  let prev=-1e8;
  for(let face of f){
   let [u,v]=P.rotate(face.x,face.y,k),depth=u+v+face.z;ok(depth>=prev);prev=depth;
   let q=face.points,plane=face.side==="east"?0:face.side==="south"?1:2,b=[u,v,face.z];eq(new Set(q.map(t=>t.join("/"))).size,4);
   for(let point of q){eq(point[plane],b[plane]+1);ok(point.every((n,i)=>n===b[i]||n===b[i]+1));let [px,py]=P.projection(point);ok(px>=0&&px<=504&&py>=0&&py<=470)}
  }
 }
}
for(let mask=0;mask<256;mask++){let a=P.blank();for(let i=0;i<8;i++)if(mask&(1<<i)){let x=2+(i&1),y=3+((i>>1)&1),z=1+(i>>2);a[z*64+y*8+x]=i+1;}check(a)}
let a=P.cottage();check(a);check(Array(P.S).fill(4));eq(P.stats(a).reduce((a,b)=>a+b),448);eq(P.stats(a),[310,33,20,16,32,18,6,1,6,6]);eq(P.importScene(P.exportScene(a)),a);eq(P.importScene(P.exportScene(P.blank())),P.blank());
let b=P.set(a,7,7,6,9);eq(a[P.idx(7,7,6)],0);eq(b[P.idx(7,7,6)],9);eq(b.filter((v,i)=>v!==a[i]).length,1);
for(let bad of ['{}','null','{bad',JSON.stringify({format:"pond-post-1",width:8,depth:8,height:7,cells:new Array(448).fill(10)}),P.exportScene(a).replace('"width":8','"width":9')," ".repeat(16001)]){checks++;assert.throws(()=>P.importScene(bad))}
for(let bad of [new Array(448),Array(447).fill(0),Array(448).fill(-1),Array(448).fill(2.3)]){ok(!P.valid(bad));checks++;assert.throws(()=>P.exportScene(bad))}
for(let k=0;k<4;k++){let day=P.svg(a,k,"day"),dusk=P.svg(a,k,"dusk");ok(day!==dusk);eq((day.match(/<polygon/g)||[]).length,P.faces(a,k).length);eq(day,P.svg(a,k,"day"));}
console.log(checks+" face, projection, rotation and persistence assertions");
