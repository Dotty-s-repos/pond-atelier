const assert=require("node:assert/strict"),{paginate,bitmap}=require("./pager");
const font=require("./font.json");let cases=0,pages=0;
const check=(s,w,h,g,l)=>{
 const p=paginate(s,w,h,g,l),normalized=s.replace(/\r\n?/g,"\n"),ch=Array.from(normalized);
 assert.equal(p.pages.map(x=>x.transcript).join(""),normalized);
 let at=0,hard=0;
 const capX=Math.min(30,Math.floor((w+g)/(5+g))),capY=Math.min(8,Math.floor((h+l)/(7+l)));
 assert.equal(p.columns,capX);assert.equal(p.rows,capY);
 for(let j=0;j<p.pages.length;j++){
  const q=p.pages[j];assert.equal(q.from,at);assert.ok(q.lines.length<=capY);if(j+1<p.pages.length)assert.equal(q.lines.length,capY);
  const expected=Array.from({length:h},()=>Array(w).fill("0"));let missing=0;
  for(let y=0;y<q.lines.length;y++){
   const line=q.lines[y],glyphs=Array.from(line.text);assert.equal(line.from,at);
   assert.equal(ch.slice(line.from,line.to).join(""),line.text+(line.break==="hard"?"\n":""));
   assert.ok(glyphs.length<=capX);if(line.break==="hard")hard++;
   at=line.to;
   for(let x=0;x<glyphs.length;x++){
    const key=glyphs[x].replace(/[a-z]/g,c=>c.toUpperCase());
    const glyph=Object.hasOwn(font.glyphs,key)?font.glyphs[key]:font.glyphs["?"];
    if(!Object.hasOwn(font.glyphs,key))missing++;
    for(let yy=0;yy<7;yy++)for(let xx=0;xx<5;xx++)expected[y*(7+l)+yy][x*(5+g)+xx]=glyph[yy][xx];
   }
  }
  assert.equal(q.to,at);const got=bitmap(font,p,j);
  assert.equal(got.replacements,missing);assert.deepEqual(got.rows,expected.map(r=>r.join("")));
  pages++;
 }
 assert.equal(at,ch.length);assert.equal(hard,ch.filter(x=>x==="\n").length);
 cases++;
};
assert.deepEqual(paginate("AB CD",17,7).pages.map(p=>p.transcript),["AB ","CD"]);
assert.deepEqual(paginate("ABCDEFGHI",17,7).pages.map(p=>p.transcript),["ABC","DEF","GHI"]);
assert.deepEqual(paginate("A\n",17,7).pages.map(p=>p.transcript),["A\n",""]);
assert.throws(()=>paginate("x".repeat(2001)));assert.throws(()=>paginate("x",4));assert.throws(()=>paginate("x",20,6));
for(const s of [""," ","\n","\n\n","\r\n","A\rB","AB CD","a🦆Z","  LONGWORDWITHOUTBREAKS\n hello  ","x".repeat(2000)])
 for(const [w,h,g,l] of [[5,7,0,0],[17,7,1,2],[41,16,2,2],[180,70,0,0],[167,34,1,2]])check(s,w,h,g,l);
let seed=12345;
const rand=n=>((seed=Math.imul(seed,1664525)+1013904223>>>0)%n);
const chars=Array.from("ABC ab\n\r🦆?  ");
for(let i=0;i<500;i++){
 const s=Array.from({length:rand(140)},()=>chars[rand(chars.length)]).join("");
 check(s,5+rand(176),7+rand(64),rand(4),rand(5));
}
console.log({cases,pages,exactSourceAndPixelChecks:"passed"});
