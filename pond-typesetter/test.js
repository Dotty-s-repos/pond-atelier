"use strict";
const fs=require("fs"),assert=require("assert/strict"),M=require("./model.js");
const font=M.readFont(fs.readFileSync("font.json","utf8")),fixtures=JSON.parse(fs.readFileSync("fixtures.json"));
let cases=0,edits=0,negative=0;
for(const c of fixtures){
 const r=M.layout(font,c.text,c.gap,c.lineGap,c.align);
 assert.deepEqual(r,c.expected);cases++;
 // The plain-text export preserves all spaces, exact row lengths, and line breaks.
 assert.equal(M.ascii(r),r.rows.map(x=>Array.from(x,k=>k==="1"?"#":" ").join("")).join("\n")+"\n");
}
const baseline=M.serialize(font);
for(const k of M.keys)for(let y=0;y<7;y++)for(let x=0;x<5;x++)for(const ink of [false,true]){
 const g=M.setPixel(font,k,x,y,ink);
 assert.equal(g.glyphs[k][y][x],ink?"1":"0");
 let changed=0;
 for(const a of M.keys)for(let b=0;b<7;b++)for(let c=0;c<5;c++)if(g.glyphs[a][b][c]!==font.glyphs[a][b][c])changed++;
 assert.equal(changed,font.glyphs[k][y][x]===(ink?"1":"0")?0:1);
 assert.equal(M.serialize(font),baseline);edits++;
}
assert.equal(M.serialize(M.readFont(baseline)),baseline);
const reject=(f)=>{assert.throws(f);negative++};
for(const t of [null,{},1,[]])reject(()=>M.layout(font,t));
for(const t of ["A".repeat(241),"\n".repeat(12)])reject(()=>M.layout(font,t));
for(const n of [-1,6,1.2,NaN]){reject(()=>M.layout(font,"A",n));reject(()=>M.layout(font,"A",1,n))}
reject(()=>M.layout(font,"A",1,2,"justify"));
for(const k of ["","AB","🐸","@"])reject(()=>M.setPixel(font,k,0,0,true));
reject(()=>M.setPixel(font,"A",5,0,true));reject(()=>M.setPixel(font,"A",0,7,true));reject(()=>M.setPixel(font,"A",0,0,1));
for(const f of [{version:2,glyphs:font.glyphs},{version:1,glyphs:{...font.glyphs,extra:[]}}, {version:1,glyphs:{...font.glyphs,A:['11111']}},{version:1,glyphs:{...font.glyphs,A:Array(7).fill('1111x')}}])reject(()=>M.readFont(f));
const samples=[{name:"pond-post",text:"POND POST\nOPEN 7-9",align:"center",scale:12,ink:"#174f43",paper:"#fff7df"},{name:"frog-label",text:"FROG!\nROOM 02",align:"right",scale:8,ink:"#513d65",paper:"#f9e9f1"},{name:"empty",text:"",align:"left",scale:2,ink:"#111111",paper:"#ffffff"}];
fs.mkdirSync("samples",{recursive:true});
for(const s of samples){
 const r=M.layout(font,s.text,1,2,s.align);
 fs.writeFileSync("samples/"+s.name+".svg",M.svg(r,s.scale,s.ink,s.paper));
 fs.writeFileSync("samples/"+s.name+".txt",M.ascii(r));
}
fs.writeFileSync("samples/manifest.json",JSON.stringify(samples,null,2)+"\n");
const raster=M.layout(font,"A");
for(const c of ["red","\"/><script>","##ffffff","#zzzzzz"])reject(()=>M.svg(raster,8,c));
reject(()=>M.svg(raster,0));reject(()=>M.svg({width:1,height:7,rows:Array(7).fill("x")}));
console.log({cases,edits,negative,samples:samples.length});
