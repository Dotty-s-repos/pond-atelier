const fs=require("fs"),assert=require("node:assert/strict"),crypto=require("crypto"),D=require("./sprites.json"),M=require("./model");
let checks=0;const check=x=>{assert(x);checks++;};const hash=a=>crypto.createHash("sha256").update(Buffer.from(a)).digest("hex");let stats=[];
for(const c of D.creatures){
 let roles=D.roles,g=c.grid;check(g.length===16&&g.every(r=>r.length===16));
 const norm=M.rgba(g,c.normal,roles),sh=M.rgba(g,c.shiny,roles);
 check(hash(norm)===c.normalRGBA);check(hash(sh)===c.shinyRGBA);
 let mask=0,diff=0;
 for(let i=0;i<256;i++){check(norm[4*i+3]===sh[4*i+3]);if(norm[4*i+3]){mask++;if(norm.slice(i*4,i*4+3).join()!==sh.slice(i*4,i*4+3).join())diff++;}}
 check(mask===diff);check(M.counts(g)["."]===256-mask);
 for(const v of ["normal","shiny"]){
  let pal=c[v],p=M.rgba(g,pal,roles);check(M.collisions(pal,roles).length===0);
  for(const k in roles){
   let q={...pal,[k]:"#010203"},changed=M.rgba(g,q,roles),count=0;
   for(let i=0;i<256;i++){let diff=p.slice(i*4,i*4+4).join()!==changed.slice(i*4,i*4+4).join();check(diff===(g[Math.floor(i/16)][i%16]===k));if(diff)count++;}
   check(count===M.counts(g)[k]);
   const svg=M.svg(g,pal,roles,k);check((svg.match(/<rect /g)||[]).length===mask);check((svg.match(new RegExp('fill="'+pal[k]+'"','g'))||[]).length===count);
  }
  check(M.collisions(Object.fromEntries(Object.keys(roles).map(k=>[k,"#123456"])),roles)[0].length===6);
 }
 stats.push([c.name,mask,diff,M.counts(g)]);
}
assert.throws(()=>M.valid({...D.creatures[0].normal,o:"red"},D.roles));
assert.throws(()=>M.valid({},D.roles));
console.log(stats);console.log(checks+" sprite colour and mask checks; all 8 JS RGBA hashes match GPT Paint");
