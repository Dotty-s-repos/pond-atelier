"use strict";
const S=require("./model.js"),A=require("node:assert/strict"),fs=require("node:fs");let n=0;
const eq=(a,b)=>{n++;A.deepEqual(a,b)},ok=v=>{n++;A.ok(v)};
const images=Object.fromEntries(['sea','carriage','pole','window'].map(x=>[x,'data:image/png;base64,'+fs.readFileSync(x+'.png').toString('base64')]));
for(let [m,cam] of Object.entries({ground:0,match:12,fast:20})){
 let prev;for(let i=0;i<=48;i++){
  let s=S.calc(i,m);eq(s.time,i/4);eq(s.world,108+3*i);eq(s.camera,cam*i/4);eq(s.relative,108+(12-cam)*i/4);eq(s.velocity,12-cam);
  let expected=[];for(let j=-4;j<=8;j++){let x=50+160*j-cam*i/4;if(x>=-160&&x<500)expected.push(x)}
  eq(s.poles,expected);ok(s.poles[0]<0&&s.poles[0]>=-160);ok(s.poles.at(-1)+160>=500);
  if(prev){eq(s.world-prev.world,3);eq(s.relative-prev.relative,(12-cam)/4)}prev=s;
  let svg=S.scene(s,images);eq((svg.match(/<image /g)||[]).length,s.poles.length+4);ok(svg.includes('translate(0 334) scale(1 -1)'));eq((svg.match(new RegExp('x="'+s.relative+'" y="75" width="188" height="89"','g'))||[]).length,2);
 }
}
for(let [i,m] of [[-1,"match"],[49,"match"],[1.5,"match"],[10,"no"],[0,"constructor"]]){n++;A.throws(()=>S.calc(i,m))}
eq(S.calc(48,"ground").relative,252);eq(S.calc(48,"match").relative,108);eq(S.calc(48,"fast").relative,12);
let html=fs.readFileSync("watch.html","utf8"),raw=JSON.parse(html.match(/const IMAGES=(\{[^\n]*?\});/)[1]);eq(raw,images);
console.log(n+" position, viewport, reflection and asset checks");
