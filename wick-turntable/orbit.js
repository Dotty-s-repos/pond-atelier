(function(root){
'use strict';
const key=(x,y,z)=>[x,y,z].join(',');
const palette={moss:'#68ad78',leaf:'#8dcd82',shade:'#40865c',cream:'#f4e7b2',ink:'#263a43',eye:'#fff1d4',boot:'#314c56',coat:'#477e93',seam:'#5e9ca8',bag:'#a57148',brass:'#c79243',gold:'#ffd36d',glass:'#ffe9a2',base:'#3c635e',stone:'#6d8782'};
const voxels=new Map();
function put(x,y,z,c){voxels.set(key(x,y,z),{x,y,z,c})}
function block(x0,x1,y0,y1,z0,z1,c){for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)put(x,y,z,c)}
// Original sculpture: Wick, a tiny frog lamplighter, on a clipped stone plinth.
for(let x=-5;x<=6;x++)for(let z=-4;z<=4;z++)if(Math.abs(x-.5)+Math.abs(z)<8)put(x,-1,z,'base');
block(-4,5,0,0,-3,-3,'stone');block(-4,5,0,0,3,3,'stone');
block(-2,-1,0,1,0,2,'boot');block(1,2,0,1,0,2,'boot');
block(-2,2,2,4,-1,1,'coat');block(-1,1,3,4,2,2,'cream');
block(-2,2,2,2,2,2,'seam');block(-3,-3,2,4,0,1,'moss');block(3,3,2,4,0,1,'moss');
put(-3,2,2,'leaf');put(3,3,2,'leaf');block(-1,1,3,4,-2,-2,'bag');
block(-1,1,4,4,-3,-3,'bag');put(0,4,-4,'brass');put(0,3,-3,'brass');
block(-2,2,5,6,-1,2,'moss');block(-3,3,6,6,0,1,'leaf');block(-2,2,5,5,3,3,'cream');
put(-1,5,3,'ink');put(0,5,3,'ink');put(1,5,3,'ink');put(-2,6,2,'leaf');put(2,6,2,'leaf');
for(const x of [-3,1]){block(x,x+1,7,8,0,1,'leaf');block(x,x+1,7,8,2,2,'eye');put(x+1,7,2,'ink')}
block(4,5,1,1,1,2,'brass');block(4,5,3,3,1,2,'brass');block(4,5,2,2,1,2,'glass');
put(4,2,3,'brass');put(5,2,3,'gold');put(4,4,1,'brass');put(4,4,2,'brass');put(3,4,2,'brass');
const dirs=[
 {n:[1,0,0],c:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],shade:.83},
 {n:[-1,0,0],c:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]],shade:.66},
 {n:[0,1,0],c:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],shade:1.1},
 {n:[0,-1,0],c:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],shade:.53},
 {n:[0,0,1],c:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],shade:.96},
 {n:[0,0,-1],c:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]],shade:.76}
];
const faces=[];
for(const v of voxels.values())for(let i=0;i<dirs.length;i++){const d=dirs[i];if(!voxels.has(key(v.x+d.n[0],v.y+d.n[1],v.z+d.n[2])))faces.push({i,c:v.c,cell:[v.x,v.y,v.z],points:d.c.map(([x,y,z])=>[v.x+x,v.y+y,v.z+z])})}
const mod=(a,b)=>(a%b+b)%b,clamp=(n,l,h)=>Math.max(l,Math.min(h,n));
const base={az:30,el:15,zoom:100};
function next(s,action){switch(action){
case 'left':return {...s,az:mod(s.az-15,360)};
case 'right':return {...s,az:mod(s.az+15,360)};
case 'up':return {...s,el:clamp(s.el+15,0,60)};
case 'down':return {...s,el:clamp(s.el-15,0,60)};
case 'in':return {...s,zoom:clamp(s.zoom+10,70,150)};
case 'out':return {...s,zoom:clamp(s.zoom-10,70,150)};
case 'front':return {az:0,el:0,zoom:100};
case 'back':return {az:180,el:0,zoom:100};
case 'top':return {az:30,el:60,zoom:80};
case 'reset':return {...base};
default:return s}}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function camera(s){
 const a=s.az*Math.PI/180,e=s.el*Math.PI/180;
 return {right:[Math.cos(a),0,-Math.sin(a)],up:[-Math.sin(e)*Math.sin(a),Math.cos(e),-Math.sin(e)*Math.cos(a)],toward:[Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)]}
}
function tint(hex,m){return '#'+[1,3,5].map(i=>Math.min(255,Math.round(parseInt(hex.slice(i,i+2),16)*m)).toString(16).padStart(2,'0')).join('')}
function projected(s){
 const c=camera(s), scale=26*s.zoom/100;
 const vec=p=>[p[0]-.75,p[1]-3.65,p[2]-.5];
 const project=p=>[250+scale*dot(vec(p),c.right),250-scale*dot(vec(p),c.up)];
 return faces.filter(f=>dot(dirs[f.i].n,c.toward)>1e-9).map(f=>({p:f.points.map(project),depth:f.points.reduce((a,p)=>a+dot(p,c.toward),0)/4,color:tint(palette[f.c],dirs[f.i].shade),face:f})).sort((a,b)=>a.depth-b.depth)
}
function render(s){return projected(s).map(f=>'<polygon points="'+f.p.map(p=>p.map(n=>n.toFixed(3)).join(',')).join(' ')+'" fill="'+f.color+'" stroke="'+f.color+'" stroke-width=".45" stroke-linejoin="round"/>').join('')}
function direction(az){return ['front','front-right','right profile','back-right','back','back-left','left profile','front-left'][Math.floor(mod(az+22.5,360)/45)]}
function describe(s){const d=direction(s.az);const details={front:'Round eyes, cream mouth and front of blue coat.','front-right':'The lantern and golden handle are visible on the near side.','right profile':'Lantern side, with the coat and pack behind.', 'back-right':'The brown backpack and lantern.','back':'The back of the blue coat and small brown backpack.','back-left':'Backpack from the opposite side.','left profile':'The unladen hand and the backpack.','front-left':'Wick’s cheek and coat front.'};return d+' · azimuth '+s.az+'° · elevation '+s.el+'° · zoom '+s.zoom+'%. '+details[d]}
const keyboard={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down','+':'in','=':'in','-':'out',Home:'reset'};
function keyAction(event){return event.ctrlKey||event.metaKey||event.altKey||event.isComposing?null:keyboard[event.key]||null}
const api={voxels,faces,dirs,base,next,camera,dot,projected,render,describe,keyAction};if(typeof module!=='undefined')module.exports=api;else root.Wick=api;
})(typeof globalThis!=='undefined'?globalThis:this);
