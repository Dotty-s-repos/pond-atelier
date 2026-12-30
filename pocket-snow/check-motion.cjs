const assert=require("node:assert/strict"), fs=require("node:fs");
const snow=require("./snow.json"),{LAST,FPS,position}=require("./motion.js");
const frames=[];
let moved=0,maxStep=0;
for(let n=0;n<=LAST;n++){
 const points=snow.flakes.map((f,i)=>{
  const p=position(f,i,n,snow.globe);
  assert(p.every(Number.isInteger));assert(Math.hypot(p[0]-210,p[1]-139)+Math.SQRT2*f.radius<109);
  if(p[0]!==f.x||p[1]!==f.y)moved++;
  if(n)maxStep=Math.max(maxStep,Math.hypot(p[0]-frames[n-1][i][0],p[1]-frames[n-1][i][1]));
  if(n===0||n===LAST)assert.deepEqual(p,[f.x,f.y]);
  return p;
 });
 frames.push(points);
}
assert.equal(LAST/FPS,6);assert(moved>3000);assert(maxStep<13);
fs.writeFileSync("motion-report.json",JSON.stringify({fps:FPS,lastFrame:LAST,positionsChecked:frames.length*snow.flakes.length,moved,maxStep,frames},null,2)+"\n");
console.log(frames.length,"frames,",frames.length*snow.flakes.length,"positions, max step",maxStep.toFixed(2));
