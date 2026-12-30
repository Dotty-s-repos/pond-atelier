'use strict';
const assert=require('node:assert/strict'),m=require('./model.js'),cards=require('./cards.json');
let checks=0,partialN=0,fullN=0;
function ck(a,b){assert.deepEqual(a,b);checks++;}
function relation(s,c){const [kind,a,b]=c, x=s[a]%4,y=Math.floor(s[a]/4),u=s[b]%4,v=Math.floor(s[b]/4);
 switch(kind){case'north':return y<v;case'west':return x<u;case'row':return y===v;case'column':return x===u;case'adjacent':return (x===u&&Math.abs(y-v)===1)||(y===v&&Math.abs(x-u)===1);case'diagonal':return Math.abs(x-u)===1&&Math.abs(y-v)===1;}
}
function tally(s,type){let n=[0,0,0,0];for(const i of s){n[type==='row'?Math.floor(i/4):i%4]++;}return n;}
function isValid(c,s){return s.every((n,i)=>n===-1||[[0,1],[2,3],[3,4],[0,2]][i].includes(c.grid[n]))&&s.filter(n=>n!==-1).length===new Set(s.filter(n=>n!==-1)).size;}
const eq=(a,b)=>a.join(',')===b.join(',');
for(const c of cards){
 const pool=[],base=[],wins=[];
 for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let d=0;d<16;d++)for(let e=0;e<16;e++){
  const s=[a,b,d,e];const legal=isValid(c,s);if(!legal)continue;
  fullN++;pool.push(s);
  const matches=eq(tally(s,'row'),c.rows)&&eq(tally(s,'col'),c.cols);
  if(matches){base.push(s);if(c.clues.every(cl=>relation(s,cl)))wins.push(s);}
  ck(m.won(c,s),wins.at(-1)===s);
 }
 ck(pool.length,c.pool);ck(base.length,c.base);ck(wins,[c.solution]);ck(m.solutions(c),wins);ck(m.solutions(c,[-1,-1,-1,-1],[]),base);
 c.clues.forEach((cl,i)=>ck(m.solutions(c,[-1,-1,-1,-1],c.clues.filter((_,k)=>k!==i)).length,c.removal[i]));
 for(let a=-1;a<16;a++)for(let b=-1;b<16;b++)for(let d=-1;d<16;d++)for(let e=-1;e<16;e++){
  const s=[a,b,d,e];const valid=isValid(c,s);ck(m.valid(c,s),valid);
  if(!valid)continue;partialN++;
  ck(m.solutions(c,s),wins.filter(w=>s.every((n,i)=>n===-1||n===w[i])));
  for(let i=0;i<4;i++)for(let n=-1;n<16;n++){let q=s.slice();q[i]=n;const expected=isValid(c,q)?q:null;ck(m.place(c,s,i,n),expected);}
 }
}
console.log({checks,fullN,partialN});
