'use strict';
const affinity=[[0,1],[2,3],[3,4],[0,2]];
const terrain=['Puddle','Stone','Leaf','Cup','Lamp'];
const palNames=['Rillcap','Cupwinkle','Wickflutter','Siltseed'];
const coord=n=>String.fromCharCode(65+n%4)+(1+Math.floor(n/4));
const tally=(p,axis)=>Array.from({length:4},(_,i)=>p.filter(x=>x>=0&&(axis===0?Math.floor(x/4):x%4)===i).length);
const same=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
function relation(p,[t,a,b]){
 if(p[a]<0||p[b]<0)return null;
 const ar=p[a]>>2,ac=p[a]%4,br=p[b]>>2,bc=p[b]%4;
 return ({north:ar<br,west:ac<bc,row:ar===br,column:ac===bc,adjacent:Math.abs(ar-br)+Math.abs(ac-bc)===1,diagonal:Math.abs(ar-br)===1&&Math.abs(ac-bc)===1})[t];
}
function valid(card,p){
 return Array.isArray(p)&&p.length===4&&p.every((x,i)=>Number.isInteger(x)&&x>=-1&&x<16&&(x<0||affinity[i].includes(card.grid[x])))&&new Set(p.filter(x=>x>=0)).size===p.filter(x=>x>=0).length;
}
function solutions(card,partial=[-1,-1,-1,-1],clues=card.clues){
 if(!valid(card,partial))return [];
 const out=[],p=partial.slice();
 function rec(i){
   if(i===4){if(same(tally(p,0),card.rows)&&same(tally(p,1),card.cols)&&clues.every(c=>relation(p,c)))out.push(p.slice());return;}
   if(p[i]>=0){rec(i+1);return;}
   for(let n=0;n<16;n++)if(!p.includes(n)&&affinity[i].includes(card.grid[n])){
     p[i]=n;if(tally(p,0).every((v,k)=>v<=card.rows[k])&&tally(p,1).every((v,k)=>v<=card.cols[k])&&clues.every(c=>relation(p,c)!==false))rec(i+1);p[i]=-1;
   }
 }
 rec(0);return out;
}
function place(card,p,who,cell){
 if(!valid(card,p)||!Number.isInteger(who)||who<0||who>3||!Number.isInteger(cell)||cell< -1||cell>=16)return null;
 if(cell!==-1&&(!affinity[who].includes(card.grid[cell])||p.some((x,i)=>i!==who&&x===cell)))return null;
 const q=p.slice();q[who]=cell;return q;
}
const won=(card,p)=>valid(card,p)&&p.every(x=>x>=0)&&same(tally(p,0),card.rows)&&same(tally(p,1),card.cols)&&card.clues.every(c=>relation(p,c));
const textClue=([t,a,b])=>palNames[a]+({north:' is north of ',west:' is west of ',row:' is in the same row as ',column:' is in the same column as ',adjacent:' is orthogonally next to ',diagonal:' is exactly one row and one column away from '})[t]+palNames[b]+'.';
if(typeof module!=='undefined')module.exports={affinity,terrain,palNames,coord,tally,relation,valid,solutions,place,won,textClue};
