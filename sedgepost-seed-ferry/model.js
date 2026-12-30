'use strict';
const moves=['N','E','S','W','Wait'];
const arrows='^>v<';
function start(l){return {p:l.grid.join('').indexOf('F'),t:0,c:false}}
function cell(l,p){return l.grid[(p/l.grid[0].length)|0][p%l.grid[0].length]}
function step(l,p,d){
 const w=l.grid[0].length,h=l.grid.length;
 if(d===4)return p;
 let x=p%w,y=Math.floor(p/w);
 if(d===0)y--;else if(d===1)x++;else if(d===2)y++;else x--;
 if(x<0||x>=w||y<0||y>=h||l.grid[y][x]==='#')return -1;
 return y*w+x;
}
function direction(l,p,t){const n=arrows.indexOf(cell(l,p));return n<0?-1:(n+2*t)%4}
function finish(l,s){return s.c&&cell(l,s.p)==='G'}
function key(s){return [s.p,s.t,+s.c].join('/')}
function preview(l,s,a){
 if(finish(l,s))return null;
 const d=moves.indexOf(a);if(d<0)return null;
 const mid=step(l,s.p,d);if(mid<0)return null;
 const dr=direction(l,mid,s.t);let p=mid,blocked=false;if(dr>=0){const q=step(l,mid,dr);if(q>=0)p=q;else blocked=true}
 return {mid,dr,blocked,after:{p,t:1-s.t,c:s.c||cell(l,p)==='S'}}
}
function census(l,s=start(l)){
 const seen=new Map([[key(s),{s,n:0,ways:1,path:[]}]]),q=[s];let best=Infinity,ways=0,path=null,actions=0;
 for(let i=0;i<q.length;i++){
  const v=q[i],r=seen.get(key(v));
  if(finish(l,v)){if(r.n<best){best=r.n;ways=0;path=r.path}if(r.n===best)ways+=r.ways;continue}
  for(const a of moves){const p=preview(l,v,a);if(!p)continue;actions++;const k=key(p.after);if(!seen.has(k)){seen.set(k,{s:p.after,n:r.n+1,ways:0,path:[...r.path,a]});q.push(p.after)}
   const n=seen.get(k);if(n.n===r.n+1)n.ways+=r.ways}}
 return {min:Number.isFinite(best)?best:null,ways,path,states:seen.size,actions};
}
if(typeof module==='object')module.exports={moves,arrows,start,cell,step,direction,finish,key,preview,census};
