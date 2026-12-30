const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,f)),html=read('view.html').toString(),report=JSON.parse(read('check.json'));let count=0;
const eq=(a,b)=>{assert.deepEqual(a,b);count++},modes=['resting','welded','hovering'],angles=[45,135,225,315],makeButton=(name,values)=>values.map(v=>({dataset:{[name]:v},attrs:{},setAttribute(k,v){this.attrs[k]=v},addEventListener(_,f){this.f=f}})),mb=makeButton('mode',modes),ab=makeButton('angle',[0,1,2,3]);
const e=Object.fromEntries(['preview','modeTitle','modeNote','pieces','vertices','quads','pairs','volume','seam'].map(k=>[k,{}]));
vm.runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],{document:{getElementById:k=>e[k],querySelectorAll:s=>s==='[data-mode]'?mb:ab}});
const check=(m,a)=>{
 const model=report.models[modes[m]],name=(m===2?'hover':'contact')+'-'+String(angles[a]).padStart(3,'0')+'.png';
 eq(Buffer.from(e.preview.src.split(',')[1],'base64').equals(read(name)),true);
 eq(e.preview.alt.includes(m===2?'hovering one unit':'resting on'),true);
 for(const [k,v] of Object.entries({pieces:model.pieces.length,vertices:model.total_vertices,quads:model.total_quads,pairs:model.coincident_face_pairs,volume:model.volume}))eq(e[k].textContent,String(v));
 mb.forEach((b,i)=>eq(b.attrs['aria-pressed'],String(i===m)));ab.forEach((b,i)=>eq(b.attrs['aria-pressed'],String(i===a)));
 eq(e.seam.textContent.includes(m===0?'contact squares':m===1?'inside the solid':'empty space'),true)
};
check(0,0);
for(let m=0;m<3;m++)for(let a=0;a<4;a++){mb[m].f();ab[a].f();check(m,a);for(let n=0;n<3;n++)for(let b=0;b<4;b++){mb[n].f();check(n,a);ab[b].f();check(n,b);mb[m].f();ab[a].f();check(m,a)}}
eq((html.match(/<rect x=/g)||[]).length,66);eq((html.match(/fill="#c58352"/g)||[]).length,32);
for(const f of ['resting.obj','welded.obj','hovering.obj','snail.mtl','check.json']){eq(html.includes('href="'+f+'"'),true);eq(read(f).length>0,true)}
console.log(count,'checks passed')
