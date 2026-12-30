const a=require('node:assert/strict'),W=require('./orbit');
const round=n=>Math.round(n*1e9)/1e9||0;
a.equal(new Set(W.faces.map(f=>f.cell.join(',')+':'+f.i)).size,W.faces.length);
let ext=0;
for(const v of W.voxels.values())for(const n of W.dirs){if(!W.voxels.has([v.x+n.n[0],v.y+n.n[1],v.z+n.n[2]].join(',')))ext++}
a.equal(ext,W.faces.length);let views=0,polygons=0;
for(let az=0;az<360;az+=15)for(let el=0;el<=60;el+=15)for(let zoom=70;zoom<=150;zoom+=10){
 const s={az,el,zoom},c=W.camera(s);views++;
 for(const v of Object.values(c))a.equal(round(W.dot(v,v)),1);
 a.equal(round(W.dot(c.right,c.up)),0);a.equal(round(W.dot(c.right,c.toward)),0);a.equal(round(W.dot(c.up,c.toward)),0);
 const p=W.projected(s);
 const expected=W.faces.filter(f=>W.dirs[f.i].n.map((n,i)=>n*c.toward[i]).reduce((x,y)=>x+y,0)>1e-9).length;
 a.equal(p.length,expected);polygons+=p.length;
 for(let i=0;i<p.length;i++){
  const f=p[i];a.ok(f.p.flat().every(Number.isFinite));a.ok(/^#[0-9a-f]{6}$/.test(f.color));
  if(i)a.ok(p[i-1].depth<=f.depth+1e-9);
  const [x,y,z]=f.face.cell; // independently compare face centers against explicit view transforms
  const center=f.face.points.reduce((v,q)=>v.map((n,j)=>n+q[j]/4),[0,0,0]);
  const A=az*Math.PI/180,E=el*Math.PI/180,k=26*zoom/100;
  const q=[center[0]-.75,center[1]-3.65,center[2]-.5];
  const expectedX=250+k*(q[0]*Math.cos(A)-q[2]*Math.sin(A));
  const expectedY=250-k*(q[1]*Math.cos(E)-Math.sin(E)*(q[0]*Math.sin(A)+q[2]*Math.cos(A)));
  a.equal(round(f.p.reduce((v,q)=>v+q[0]/4,0)),round(expectedX));
  a.equal(round(f.p.reduce((v,q)=>v+q[1]/4,0)),round(expectedY));
 }
 a.ok(W.describe(s).includes('azimuth '+az+'°'));
 for(const [act,rev] of [['left','right'],['right','left']])a.deepEqual(W.next(W.next(s,act),rev),s);
 for(const [act,lo,hi,prop] of [['up',0,60,'el'],['down',0,60,'el'],['in',70,150,'zoom'],['out',70,150,'zoom']]){const n=W.next(s,act);a.ok(n[prop]>=lo&&n[prop]<=hi)}
}
a.deepEqual(W.next({az:12,el:50,zoom:150},'reset'),W.base);
a.equal(W.keyAction({key:'ArrowLeft',ctrlKey:true}),null);a.equal(W.keyAction({key:'Space'}),null);
console.log({voxels:W.voxels.size,externalFaces:ext,views,polygons});
