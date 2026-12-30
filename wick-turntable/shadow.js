(function(root){
'use strict';
const W=typeof module!=='undefined'?require('./orbit'):root.Wick;
const directions=['Front','Lantern side','Back','Unladen side'];
// Each view is cardinal and level. Screen right coordinates and camera depth are
// exact integers (voxel centers), not sampled SVG pixels.
const axes=[([x,y,z])=>[x,y,z],([x,y,z])=>[-z,y,x],([x,y,z])=>[-x,y,-z],([x,y,z])=>[z,y,-x]];
const material={moss:'moss green',leaf:'leaf green',shade:'dark green',cream:'cream',ink:'ink',eye:'ivory',boot:'dark boot',coat:'blue coat',seam:'blue trim',bag:'brown backpack',brass:'brass',gold:'yellow lamp',glass:'pale lamp',base:'dark plinth',stone:'stone'};
const colors={moss:'#68ad78',leaf:'#8dcd82',shade:'#40865c',cream:'#f4e7b2',ink:'#263a43',eye:'#fff1d4',boot:'#314c56',coat:'#477e93',seam:'#5e9ca8',bag:'#a57148',brass:'#c79243',gold:'#ffd36d',glass:'#ffe9a2',base:'#3c635e',stone:'#6d8782'};
function project(dir){
 const map=new Map(),cells=[];
 for(const v of W.voxels.values()){
  const [u,y,d]=axes[dir]([v.x,v.y,v.z]);cells.push([u,y,d,v.c]);
  const k=u+','+y;if(!map.has(k)||map.get(k).d<d)map.set(k,{d,c:v.c})
 }
 const min=Math.min(...cells.map(v=>v[0])),max=Math.max(...cells.map(v=>v[0])),low=Math.min(...cells.map(v=>v[1])),high=Math.max(...cells.map(v=>v[1]));
 const grid=Array.from({length:high-low+1},(_,r)=>Array.from({length:max-min+1},(_,c)=>map.get((min+c)+','+(high-r))?.c||null));
 const pattern=g=>g.map(r=>r.map(v=>v?'#':'.').join('')).join('/');
 const reflected=grid.map(r=>[...r].reverse());
 // The clerk is allowed to turn the paper over. Use one deterministic,
 // reflection-normalized orientation, retaining the material at each cell.
 const flipped=pattern(reflected)<pattern(grid);
 const normalized=flipped?reflected:grid;
 return {dir,grid,normalized,flipped,signature:pattern(normalized),width:max-min+1,height:high-low+1}
}
const views=directions.map((_,i)=>project(i));
function possible(signature,clues=[]){return views.filter(v=>v.signature===signature&&clues.every(q=>v.normalized[q.row]?.[q.col]===q.material)).map(v=>v.dir)}
function clueOptions(dir){
 const v=views[dir],prior=possible(v.signature);
 return v.normalized.flatMap((r,row)=>r.flatMap((m,col)=>m?[{row,col,material:m}]:[])).filter(q=>possible(v.signature,[q]).length===1&&prior.length>1)
}
function chooseClue(dir){const c=clueOptions(dir);const priority=['bag','glass','gold','eye','cream','coat','brass','ink','seam','moss','leaf','boot','base','stone'];return c.sort((a,b)=>priority.indexOf(a.material)-priority.indexOf(b.material)||a.row-b.row||a.col-b.col)[0]}
const cards=views.map(v=>({dir:v.dir,signature:v.signature,grid:v.normalized.map(r=>r.map(x=>!!x)),clue:chooseClue(v.dir)}));
function maskSet(bits){return directions.map((_,i)=>i).filter(i=>bits&(1<<i))}
function expected(card,withClue){return possible(card.signature,withClue?[card.clue]:[])}
function matches(card,withClue,bits){const a=expected(card,withClue),b=maskSet(bits);return a.length===b.length&&a.every((x,i)=>x===b[i])}
const api={directions,material,colors,axes,project,views,possible,clueOptions,chooseClue,cards,maskSet,expected,matches};if(typeof module!=='undefined')module.exports=api;else root.Shadow=api;
})(typeof globalThis!=='undefined'?globalThis:this);
