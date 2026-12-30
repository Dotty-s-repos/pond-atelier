'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const ctx=vm.createContext({});vm.runInContext(fs.readFileSync(__dirname+'/model.js','utf8')+'\n'+fs.readFileSync(__dirname+'/press.js','utf8')+'\nthis.api={solutions,valid,relation,cardFromTarget,allTrueClues,minimize,parseCard,paint}',ctx);
const a=ctx.api, norm=x=>JSON.parse(JSON.stringify(x));let checks=0,targets=0,max=0,counts={};
const ck=(x,y)=>{assert.deepEqual(norm(x),norm(y));checks++;};
const example=require('./example.json');
const cases=[example.grid,...[[0,1,2,3,4,0,1,2,3,4,0,1,2,3,4,0],[0,0,0,0,2,2,2,2,3,3,3,3,4,4,4,4],[4,3,2,1,0,4,3,2,1,0,4,3,2,1,0,4]]];
const habitats=[[0,1],[2,3],[3,4],[0,2]];
function pool(g){const result=[];for(let x=0;x<16;x++)for(let y=0;y<16;y++)for(let z=0;z<16;z++)for(let w=0;w<16;w++){let p=[x,y,z,w];if(new Set(p).size===4&&p.every((n,i)=>habitats[i].includes(g[n])))result.push(p);}return result;}
function totals(p){let r=[0,0,0,0],c=[0,0,0,0];for(let n of p){r[n>>2]++;c[n%4]++;}return r.join('')+c.join('');}
function rel(s,c){let [t,i,j]=c,x=s[i]%4,y=s[i]>>2,u=s[j]%4,v=s[j]>>2;switch(t){case'north':return y<v;case'west':return x<u;case'row':return y===v;case'column':return x===u;case'adjacent':return (x===u&&Math.abs(y-v)===1)||(y===v&&Math.abs(x-u)===1);case'diagonal':return Math.abs(x-u)===1&&Math.abs(y-v)===1;}}
function independent(target){const out=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j)for(let t of ['north','west','row','column','adjacent','diagonal'])if((i<j||['north','west'].includes(t))&&rel(target,[t,i,j]))out.push([t,i,j]);return out;}
function minCount(alts,clues,target){
 let others=alts.filter(p=>p.join()!=target.join());
 if(!others.length)return 0;
 function tryK(start,left,remaining){if(!remaining.length)return true;if(left===0)return false;for(let i=start;i<=clues.length-left;i++){let q=remaining.filter(p=>rel(p,clues[i]));if(q.length<remaining.length&&tryK(i+1,left-1,q))return true;}return false;}
 for(let k=1;k<=clues.length;k++)if(tryK(0,k,others))return k;
 return null;
}
for(let g of cases){
 let groups=new Map(),all=pool(g);for(let p of all){let k=totals(p);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(p);}
 for(let p of all){
  const base=groups.get(totals(p)),cl=independent(p),expected=minCount(base,cl,p),r=a.minimize(g,p);targets++;max=Math.max(max,expected);counts[expected]=(counts[expected]??0)+1;
  ck(r.base,base.length);ck(r.minimum,expected);ck(r.remaining,1);ck(a.solutions(r.card),[p]);ck(a.parseCard(JSON.stringify(r.card)).card,r.card);
  for(let c of r.card.clues)ck(rel(p,c),true);
  if(r.card.clues.length)for(let x=0;x<r.card.clues.length;x++)ck(base.filter(q=>r.card.clues.every((c,i)=>i===x||rel(q,c))).length>1,true);
 }
}
ck(a.minimize(example.grid,[-1,-1,-1,-1]),null);
ck(a.paint(example.grid,example.solution,example.solution[0],4),null);
ck(a.paint(example.grid,example.solution,example.solution[0],0)[example.solution[0]],0);
let r=a.minimize(example.grid,example.solution);
for(let bad of ['{',null,{}, {...r.card,grid:[0]},{...r.card,rows:[0,0,0,0]},{...r.card,clues:[['north',0,0]]},{...r.card,clues:[['script',0,1]]},{...r.card,clues:[]}])ck(typeof a.parseCard(bad).error,'string');
ck(a.parseCard({...r.card,evil:'ignored'}).card,r.card);
console.log({targets,checks,max,counts});
