'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),m=require('./model');
let checks=0;function eq(a,b){assert.deepEqual(a,b);checks++}
const html=fs.readFileSync('index.html','utf8'),ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]),map={};eq(ids.length,new Set(ids).size);
let downloads=[],revokes=[],serial=0;
class E{
 constructor(tag='div'){this.tagName=tag;this.children=[];this.textContent='';this.value='';this.checked=false;this.disabled=false;this.className='';this.events={};this.attrs={}}
 set id(v){this._id=v;map[v]=this}get id(){return this._id}
 append(...xs){for(const x of xs){this.children.push(x);x.parent=this}}
 replaceChildren(...xs){this.children=[];this.append(...xs)}
 addEventListener(k,fn){this.events[k]=fn}
 setAttribute(k,v){this.attrs[k]=v}
 trigger(k,props={}){let prevented=false;this.events[k]?.({preventDefault(){prevented=true},...props});return prevented}
 click(){if(this.disabled)return;if(this.tagName==='a')downloads.push({href:this.href,file:this.download});else this.trigger('click')}
 remove(){this.parent.children.splice(this.parent.children.indexOf(this),1)}
 focus(){document.activeElement=this}
 getContext(){const canvas=this;return {createImageData(w,h){eq([w,h],[32,32]);return {data:new Uint8ClampedArray(w*h*4)}},putImageData(im,x,y){eq([x,y],[0,0]);canvas.bitmap=Array.from(im.data)}}}
}
for(const id of ids){const e=new E();e.id=id}
map.seed.value='2763';
const document={getElementById:id=>map[id],createElement:t=>new E(t),body:new E('body'),activeElement:null};
const blobs=new Map(),URL={createObjectURL:b=>{const k='blob:mock-'+(++serial);blobs.set(k,b);return k},revokeObjectURL:k=>revokes.push(k)};
class Blob{constructor(parts,options){this.data=parts.join('');this.type=options.type}}
const context=vm.createContext({document,URL,Blob,setTimeout:f=>f()});
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);eq(scripts.length,2);eq(scripts[0].includes(fs.readFileSync('model.js','utf8')),true);eq(scripts[1].includes(fs.readFileSync('ui.js','utf8')),true);scripts.forEach(s=>vm.runInContext(s,context));
function bitmap(g){const s=m.render(g);return s.pixels.flatMap(c=>c?[...Buffer.from(s.palette[c].slice(1),'hex'),255]:[0,0,0,0])}
const A='001002',B='322125';let a=A,b=B,expected=null;
function expectParent(k,code){eq(map[k+'-current'].textContent,code);eq(map[k+'-preview'].bitmap,bitmap(m.decode(code)));eq(map[k+'-preview'].attrs['aria-label'].endsWith('code '+code),true);for(let i=0;i<6;i++)eq(map[k+'-gene-'+i].value,code[i])}
function expectHatch(seed,mutation){
 const r=m.breed(m.decode(a),m.decode(b),seed,mutation);expected={a,b,seed,mutation,r};
 eq(map['child-code'].textContent,m.encode(r.genome));eq(map['child-preview'].bitmap,bitmap(r.genome));eq(map['receipt-head'].textContent,'A '+a+' × B '+b+' · seed '+seed+(mutation?' · one mutation':' · no mutation'));eq(map.stale.textContent,'');
 const rows=map.receipt.children;eq(rows.length,6);eq(rows.filter(x=>x.className==='changed').length,mutation?1:0);
 for(let i=0;i<6;i++){const gene=m.GENES[i],changed=r.mutation?.index===i;eq(rows[i].textContent,gene.name+': '+gene.values[r.genome[i]]+' · from '+(r.sources[i]?'B':'A')+(changed?' ('+gene.values[r.inherited[i]]+' → '+gene.values[r.genome[i]]+')':''))}
}
expectParent('a',a);expectParent('b',b);expectHatch(2763,false);eq(map['shelf-count'].textContent,'0/12');
map.mutate.checked=true;map.mutate.trigger('change');eq(map.stale.textContent.includes('Inputs changed'),true);map.hatch.click();expectHatch(2763,true);
map.save.click();eq(map['shelf-count'].textContent,'1/12');eq(map.save.disabled,true);map.save.click();eq(map['shelf-count'].textContent,'1/12');
map['as-a'].click();a=m.encode(expected.r.genome);expectParent('a',a);eq(map.stale.textContent.includes('Inputs changed'),true);
map['a-code'].value='999999';map['a-import'].click();expectParent('a',a);eq(map['a-status'].textContent.includes('Invalid'),true);
map['a-code'].value=A;eq(map['a-code'].trigger('keydown',{key:'Enter'}),true);a=A;expectParent('a',a);
eq(map.stale.textContent,'');
map['b-gene-1'].value='0';map['b-gene-1'].trigger('change');b=b[0]+'0'+b.slice(2);expectParent('b',b);eq(map.stale.textContent.includes('Inputs changed'),true);
map['b-code'].value=B;map['b-import'].click();b=B;expectParent('b',b);
for(const x of ['','-1','0.1','1e3','4294967296']){map.seed.value=x;map.seed.trigger('input');map.hatch.click();eq(map['hatch-status'].textContent.includes('whole decimal seed'),true);eq(document.activeElement,map.seed);eq(map['child-code'].textContent,m.encode(expected.r.genome))}
map.seed.value='4294967295';map.next.click();eq(map.seed.value,'0');expectHatch(0,true);
map.seed.value='1';eq(map.seed.trigger('keydown',{key:'Enter'}),true);expectHatch(1,true);
for(let i=0;i<11;i++){map.seed.value=String(i+9000);map.hatch.click();expectHatch(i+9000,true);map.save.click();eq(map['shelf-count'].textContent,(i+2)+'/12')}
eq(map.save.disabled,true);eq(map.shelf.children.length,12);
const first=map.shelf.children[0],firstCode='011125';eq(first.children[1].textContent,firstCode);eq(first.children[0].bitmap,bitmap(m.decode(firstCode)));
first.children[3].children[1].click();b=firstCode;expectParent('b',b);first.children[3].children[2].click();let last=downloads.at(-1);eq(last.file,'mosskin-'+firstCode+'.svg');eq(blobs.get(last.href).data,m.svg(m.decode(firstCode),8));eq(blobs.get(last.href).type,'image/svg+xml');eq(revokes.at(-1),last.href);
first.children[3].children[3].click();eq(map['shelf-count'].textContent,'11/12');eq(map.shelf.children.length,11);eq(document.activeElement,map.save);
map['child-download'].click();last=downloads.at(-1);eq(blobs.get(last.href).data,m.svg(expected.r.genome,8));
const all=m.cartesian();for(let i=0;i<128;i++){a=m.encode(all[(i*173)%all.length]);b=m.encode(all[(i*97+22)%all.length]);for(const [k,code] of [['a',a],['b',b]]){map[k+'-code'].value=code;map[k+'-import'].click();expectParent(k,code)}let seed=(i*2654435761)>>>0;map.seed.value=String(seed);map.mutate.checked=i%2===0;map.hatch.click();expectHatch(seed,i%2===0)}
map['as-b'].click();b=m.encode(expected.r.genome);expectParent('b',b);
map['a-download'].click();last=downloads.at(-1);eq(blobs.get(last.href).data,m.svg(m.decode(a),8));
console.log(checks+' exact inline DOM and raster mock assertions, including 128 generated hatch sessions, stored receipts, SVG downloads, mutation lettering, input validation, stale preview and seed wrap.');
