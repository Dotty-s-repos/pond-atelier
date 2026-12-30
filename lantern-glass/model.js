'use strict';
const Lantern=(()=>{
 const modes=['single','mirror','quarter','eight'],colors=['clear','amber','teal'];
 const coord=(n,i)=>[Math.floor(i/n),i%n], index=(n,r,c)=>r*n+c;
 function orbit(n,i,mode){
   if(!Number.isInteger(n)||n<1||!Number.isInteger(i)||i<0||i>=n*n||!modes.includes(mode))throw Error('invalid orbit');
   let [r,c]=coord(n,i), points=[[r,c]];
   if(mode==='mirror')points.push([r,n-1-c]);
   if(mode==='quarter'||mode==='eight'){
     for(let k=0;k<3;k++){[r,c]=[c,n-1-r];points.push([r,c])}
     if(mode==='eight')points.push(...points.map(([a,b])=>[a,n-1-b]));
   }
   return [...new Set(points.map(([r,c])=>index(n,r,c)))].sort((a,b)=>a-b);
 }
 function classes(n,mode){const unseen=new Set(Array.from({length:n*n},(_,i)=>i)),out=[];
   while(unseen.size){const o=orbit(n,unseen.values().next().value,mode);out.push(o);o.forEach(i=>unseen.delete(i))}
   return out;
 }
 function paint(board,n,i,mode,color){
   if(![0,1,2].includes(color)||board.length!==n*n)throw Error('invalid board or color');
   const targets=orbit(n,i,mode),changed=targets.filter(j=>board[j]!==color),next=board.slice();
   changed.forEach(j=>next[j]=color);
   return {next,targets,changed};
 }
 function symmetry(board,n,mode){return classes(n,mode).every(o=>o.every(i=>board[i]===board[o[0]]))}
 function counts(board){const a=[0,0,0];for(const v of board)a[v]++;return a}
 function journal(n){
   let board=Array(n*n).fill(0),past=[],future=[];
   const commit=next=>{if(board.every((v,i)=>v===next[i]))return false;past.push(board);board=next.slice();future=[];return true};
   return {
     get board(){return board.slice()},get undos(){return past.length},get redos(){return future.length},
     paint(i,mode,color){const result=paint(board,n,i,mode,color);commit(result.next);return result},
     clear(){return commit(Array(n*n).fill(0))},
     undo(){if(!past.length)return false;future.push(board);board=past.pop();return true},
     redo(){if(!future.length)return false;past.push(board);board=future.pop();return true}
   }
 }
 return {modes,colors,coord,index,orbit,classes,paint,symmetry,counts,journal};
})();
if(typeof module!=='undefined')module.exports=Lantern;
