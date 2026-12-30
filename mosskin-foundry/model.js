'use strict';
// Mosskin Foundry: fictional trait mixer. This is not a model of biology.
const W=32,H=32;
const GENES=Object.freeze([
 Object.freeze({name:'body',values:Object.freeze(['Bean','Pebble','Pear','Spindle'])}),
 Object.freeze({name:'crown',values:Object.freeze(['Leaves','Antennae','Shell ears','Crest'])}),
 Object.freeze({name:'eyes',values:Object.freeze(['Round','Sleepy','Spark'])}),
 Object.freeze({name:'markings',values:Object.freeze(['Plain','Freckles','Belt','Heart'])}),
 Object.freeze({name:'feet',values:Object.freeze(['Boots','Flippers','Tripod'])}),
 Object.freeze({name:'palette',values:Object.freeze(['Fern','Peach','Rain','Pollen','Plum','Slate'])})
]);
const PALETTES=Object.freeze([
 ['#263e39','#75ad77','#bde0a2','#e8c76c','#fff8d5'],
 ['#613f43','#df8c79','#f7c3a0','#b73f56','#fff0d5'],
 ['#29435e','#6cadd2','#a4dde3','#765baa','#fff5d2'],
 ['#554526','#deb859','#f4df9b','#bf7553','#fff6cc'],
 ['#4a375e','#a58cd0','#dab9e8','#e48b9a','#fff3de'],
 ['#31434a','#829ba4','#c5dad9','#df9c76','#ffefca']
].map(x=>Object.freeze(x)));
function validate(g){if(!Array.isArray(g)||g.length!==GENES.length||GENES.some((gene,i)=>!Number.isInteger(g[i])||g[i]<0||g[i]>=gene.values.length)||Object.keys(g).length!==GENES.length)throw Error('Invalid six-trait genome');return g}
function encode(g){return validate(g).join('')}
function decode(s){if(typeof s!=='string'||!/^\d{6}$/.test(s))throw Error('Genome must be six digits');return validate([...s].map(Number))}
function traits(g){return validate(g).map((v,i)=>({gene:GENES[i].name,name:GENES[i].values[v],value:v}))}
function cartesian(){const out=[];function visit(g){if(g.length===GENES.length){out.push(g);return}for(let v=0;v<GENES[g.length].values.length;v++)visit([...g,v])}visit([]);return out}
function random(seed){if(!Number.isInteger(seed)||seed<0||seed>0xffffffff)throw Error('Seed must be uint32');let s=seed>>>0;return ()=>{s=(s+0x6D2B79F5)>>>0;let t=Math.imul(s^(s>>>15),1|s);t^=t+Math.imul(t^(t>>>7),61|t);return (t^(t>>>14))>>>0}}
function pick(r,n){const limit=Math.floor(0x100000000/n)*n;let x;do{x=r()}while(x>=limit);return x%n}
function fromSeed(seed){const r=random(seed);return GENES.map(g=>pick(r,g.values.length))}
function breed(a,b,seed,mutate=false){
 validate(a);validate(b);if(typeof mutate!=='boolean')throw Error('Mutation must be true/false');
 const r=random(seed),sources=GENES.map(()=>pick(r,2)),inherited=sources.map((v,i)=>(v?b:a)[i]),genome=[...inherited];
 let mutation=null;if(mutate){const i=pick(r,GENES.length),before=genome[i],after=(before+1+pick(r,GENES[i].values.length-1))%GENES[i].values.length;genome[i]=after;mutation={index:i,before,after}}
 return {genome,sources,inherited,mutation};
}
function render(g){
 validate(g);const [body,crown,eyes,marks,feet,pal]=g;const grid=Array.from({length:H},()=>Array(W).fill(0));
 function put(x,y,c){if(x>=0&&x<W&&y>=0&&y<H)grid[y][x]=c}
 function rect(x,y,w,h,c){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)put(i,j,c)}
 function mirror(x,y,c){put(x,y,c);put(W-1-x,y,c)}
 function pairRect(x,y,w,h,c){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)mirror(i,j,c)}
 function ell(cx,cy,rx,ry,c){for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1)put(x,y,c)}
 // Crown sits behind the body. Four distinct silhouettes.
 if(crown===0){for(let y=2;y<10;y++)for(let x=7;x<=14;x++)if(Math.abs(x-(9+(y-2)*.55))<2.4)mirror(x,y,1);for(let y=3;y<9;y++)mirror(9+Math.floor((y-2)*.55),y,3)}
 if(crown===1){pairRect(10,3,2,8,1);pairRect(8,2,4,3,1);pairRect(9,2,2,2,4)}
 if(crown===2){ell(7.5,8,4,4,1);ell(23.5,8,4,4,1);ell(7.5,8,2,2,4);ell(23.5,8,2,2,4)}
 if(crown===3){for(let y=2;y<10;y++){let w=y<6?Math.floor((y-2)/2):2+(y-6);rect(15-w,y,2+w*2,1,1)}rect(15,4,2,6,4)}
 // Feet remain visible below every body form.
 if(feet===0){pairRect(8,25,6,5,1);pairRect(9,25,4,3,2);pairRect(9,28,5,1,3)}
 if(feet===1){for(let y=25;y<=29;y++)pairRect(5+(y-25<2?2:0),y,8-(y-25<2?2:0),1,1);pairRect(6,27,6,2,3)}
 if(feet===2){pairRect(9,25,4,4,1);rect(14,26,4,4,1);pairRect(10,26,2,2,2);rect(15,27,2,2,3)}
 const mask=Array.from({length:H},()=>Array(W).fill(false));
 for(let y=8;y<=27;y++){
  const j=y-8;let half;
  if(body===0)half=[3,5,7,8,9,9,9,9,9,9,9,9,9,9,9,8,8,7,5,3][j];
  else if(body===1)half=[4,7,9,10,11,11,11,11,11,11,11,11,11,11,11,10,9,7,5,2][j];
  else if(body===2)half=[2,4,5,6,6,7,7,8,8,9,9,10,10,10,10,9,9,8,6,4][j];
  else half=[2,3,4,5,6,7,8,8,8,8,8,8,8,8,7,6,5,4,3,2][j];
  for(let x=16-half;x<16+half;x++)mask[y][x]=true;
 }
 for(let y=8;y<=27;y++)for(let x=0;x<W;x++)if(mask[y][x]){
  const inside=mask[y-1]?.[x]&&mask[y+1]?.[x]&&mask[y][x-1]&&mask[y][x+1];
  const light=y<12||((x===10||x===21)&&y<18);put(x,y,inside?(light?3:2):1)
 }
 // Face: eye shapes are symmetric and centrally positioned in every silhouette.
 if(eyes===0){pairRect(11,14,3,4,1);mirror(12,14,5)}
 if(eyes===1){pairRect(11,15,3,1,1);mirror(11,16,1);mirror(13,16,1)}
 if(eyes===2){mirror(12,14,1);pairRect(11,15,3,1,1);mirror(12,16,1);mirror(12,15,5)}
 rect(15,18,2,1,1);mirror(14,17,1);
 if(marks===1){for(const [x,y] of [[9,19],[11,20],[10,22]])mirror(x,y,4)}
 if(marks===2){for(let y=21;y<=22;y++)for(let x=0;x<W;x++)if(mask[y][x]&&mask[y][x-1]&&mask[y][x+1]&&mask[y-1][x]&&mask[y+1][x])put(x,y,4)}
 if(marks===3){rect(13,21,2,2,4);rect(17,21,2,2,4);rect(13,22,6,2,4);rect(14,24,4,1,4);rect(15,25,2,1,4)}
 return {width:W,height:H,palette:['transparent',...PALETTES[pal]],pixels:grid.flat()};
}
function svg(g,scale=8){if(!Number.isInteger(scale)||scale<1||scale>32)throw Error('Scale 1–32');const s=render(g),parts=[];for(let y=0;y<H;y++)for(let x=0;x<W;){const c=s.pixels[y*W+x];let end=x+1;while(end<W&&s.pixels[y*W+end]===c)end++;if(c)parts.push('<rect x="'+x+'" y="'+y+'" width="'+(end-x)+'" height="1" fill="'+s.palette[c]+'"/>');x=end}return '<svg xmlns="http://www.w3.org/2000/svg" width="'+W*scale+'" height="'+H*scale+'" viewBox="0 0 '+W+' '+H+'" shape-rendering="crispEdges">'+parts.join('')+'</svg>\n'}
module.exports={W,H,GENES,PALETTES,encode,decode,traits,cartesian,fromSeed,breed,render,svg};
