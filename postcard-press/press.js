'use strict';
const kinds=['north','west','row','column','adjacent','diagonal'];
function validGrid(g){return Array.isArray(g)&&g.length===16&&g.every(x=>Number.isInteger(x)&&x>=0&&x<terrain.length);}
function cardFromTarget(grid,p){
 if(!validGrid(grid)||!valid({grid},p)||p.includes(-1))return null;
 return {grid:grid.slice(),rows:tally(p,0),cols:tally(p,1),clues:[]};
}
function allTrueClues(target){
 const clues=[];
 for(const kind of kinds)for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  if(i===j||(!['north','west'].includes(kind)&&i>j))continue;
  const c=[kind,i,j];if(relation(target,c))clues.push(c);
 }
 return clues;
}
// Choose a smallest set of advertised true clues. Each clue must eliminate
// at least one alternative. Equal-size sets use stable relation/index order.
function minimize(grid,target){
 const card=cardFromTarget(grid,target);if(!card)return null;
 const base=solutions(card),others=base.filter(s=>!same(s,target)),clues=allTrueClues(target);
 if(!others.length)return {card,base:base.length,minimum:0,remaining:1};
 const dead=clues.map(c=>others.map((p,i)=>relation(p,c)?0n:1n<<BigInt(i)).reduce((a,b)=>a|b,0n));
 const full=(1n<<BigInt(others.length))-1n;
 if(dead.reduce((a,b)=>a|b,0n)!==full)return {card,base:base.length,minimum:null,remaining:base.length};
 function search(start,left,mask,seq){
  if(mask===full)return seq;
  if(!left||clues.length-start<left)return null;
  let available=mask;for(let i=start;i<dead.length;i++)available|=dead[i];if(available!==full)return null;
  for(let i=start;i<=dead.length-left;i++){
   const n=mask|dead[i];if(n===mask)continue;
   const hit=search(i+1,left-1,n,[...seq,i]);if(hit)return hit;
  }
  return null;
 }
 for(let k=1;k<=clues.length;k++){
  const seq=search(0,k,0n,[]);
  if(seq){card.clues=seq.map(i=>clues[i]);return {card,base:base.length,minimum:k,remaining:solutions(card).length};}
 }
 throw Error('cover invariant');
}
function parseCard(raw){
 let c;try{c=typeof raw==='string'?JSON.parse(raw):raw;}catch{return {error:'Invalid JSON.'};}
 const ints=a=>Array.isArray(a)&&a.length===4&&a.every(n=>Number.isInteger(n)&&n>=0&&n<=4)&&a.reduce((x,y)=>x+y,0)===4;
 if(!c||typeof c!=='object'||!validGrid(c.grid)||!ints(c.rows)||!ints(c.cols)||!Array.isArray(c.clues)||c.clues.length>42||!c.clues.every(x=>Array.isArray(x)&&x.length===3&&kinds.includes(x[0])&&x.slice(1).every(i=>Number.isInteger(i)&&i>=0&&i<4)&&x[1]!==x[2]))return {error:'Card fields or clue values are invalid.'};
 const card={grid:c.grid.slice(),rows:c.rows.slice(),cols:c.cols.slice(),clues:c.clues.map(x=>x.slice())};
 const n=solutions(card).length;return n===1?{card}:{error:n===0?'No valid placement.':n+' placements remain; a postcard must have one answer.'};
}
function paint(grid,p,cell,value){
 if(!validGrid(grid)||!valid({grid},p)||!Number.isInteger(cell)||cell<0||cell>=16||!Number.isInteger(value)||value<0||value>=terrain.length)return null;
 const g=grid.slice();g[cell]=value;
 // If the terrain changes under a pal, leave the design untouched rather than silently remove it.
 return valid({grid:g},p)?g:null;
}
if(typeof module!=='undefined') module.exports={validGrid,cardFromTarget,allTrueClues,minimize,parseCard,paint};
