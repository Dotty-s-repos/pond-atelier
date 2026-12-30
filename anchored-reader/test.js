'use strict';
const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const A=require('./anchor'),B=JSON.parse(fs.readFileSync('story.json','utf8'));
const ids=B.movements.flatMap(m=>[m.id,...m.paragraphs.map(p=>p.id)]);
assert.equal(new Set(ids).size,15);assert(ids.every(id=>/^[mp]\d+$/.test(id)));
assert(B.movements.every(m=>m.paragraphs.every(p=>p.long.length>p.short.length)));
let pure=0;
function ok(v){assert(v);pure++}
function eq(a,b){assert.equal(a,b);pure++}
for(let n=1;n<=20;n++)for(let h=20;h<=260;h+=20)for(let shift=-40;shift<=40;shift+=20){
 let rects=Array.from({length:n},(_,i)=>({id:'p'+i,top:100+i*(h+10)+shift,bottom:100+i*(h+10)+shift+h}));
 for(let line=80;line<=360;line+=10){
  const a=A.capture(rects,line,400);
  // independent scan: if line within a block use it; otherwise choose next block or final.
  let i=0;while(i<n-1&&line>=rects[i].bottom)i++;
  let f=(line-rects[i].top)/h;
  f=f<0?0:f>1?1:f;
  eq(a.id,'p'+i);ok(Math.abs(a.fraction-f)<1e-11);
  const change=rects.map((r,j)=>({id:r.id,top:120+j*(2*h+7)-50,bottom:120+j*(2*h+7)-50+2*h}));
  let expected=400+change[i].top+2*h*f-line;
  expected=expected<0?0:expected>10000?10000:expected;
  ok(Math.abs(A.destination(a,change,line,400,10000)-expected)<1e-9);
 }
}
eq(A.capture([],100,100).id,'top');eq(A.capture([{id:'x',top:10,bottom:100}],80,0).id,'top');
eq(A.destination({id:'missing',fraction:0},[],200,500,100),100);
for(const f of [-1,2,NaN,Infinity,null,undefined,'0'])ok(!A.valid({id:'p01',fraction:f},ids));
ok(!A.valid({id:'oops',fraction:.5},ids));
for(const id of [...ids,'top'])for(const f of [0,.25,.5,1])ok(A.valid({id,fraction:f},ids));
console.log(pure+' pure anchor comparisons');
let ui=0;
function check(v){assert(v);ui++}
function same(a,b){assert.equal(a,b);ui++}
function session(width,height,store,initialHash='',failStore=false){
 let props={},handlers={},winHandlers={},y=0;let location={hash:initialHash};
 let els={}; const toolbarHeight=width<480?126:82;
 class El{
  constructor(tag){this.tag=tag;this.id='';this.textContent='';this.value='';this.children=[];this.dataset={};this.disabled=false;this.handlers={};this.attrs={};this.style={setProperty:(k,v)=>props[k]=v};}
  addEventListener(k,f){this.handlers[k]=f;}
  setAttribute(k,v){this.attrs[k]=v;}
  append(e){this.children.push(e);}
  replaceChildren(){this.children=[];}
  getBoundingClientRect(){if(this.id==='toolbar')return {top:0,bottom:toolbarHeight};if(this.id==='cover')return {top:toolbarHeight+50-y,bottom:toolbarHeight+240-y};let top=toolbarHeight+260;
   for(const el of els.story.children){const h=blockHeight(el);if(el===this)return {top:top-y,bottom:top+h-y};top+=h+20;}if(this.id==='end')return {top:top-y,bottom:top+150-y};throw Error(this.id);
  }
  get scrollHeight(){return toolbarHeight+260+els.story.children.reduce((n,e)=>n+blockHeight(e)+20,0)+height+150+32;}
 }
 function blockHeight(e){let size=parseInt(props['--size']||19);let chars=Math.floor((Math.min(width-32,650))/(size*.52));return Math.ceil(e.textContent.length/chars)*size*1.65+4;}
 for(const id of ['toolbar','edition','theme','size','smaller','larger','save','resume','link','status','story','nav','cover','end']){els[id]=new El('');els[id].id=id;}
 const root=new El('html');
 const document={getElementById:id=>els[id],createElement:tag=>new El(tag),documentElement:root};
 const window={get scrollY(){return y;},innerHeight:height,scrollTo:(x,target)=>{y=target;},addEventListener:(k,f)=>winHandlers[k]=f};
 const localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>{if(failStore)throw Error('denied');store[k]=v;}};
 const ctx=vm.createContext({document,window,localStorage,location,console});
 vm.runInContext(fs.readFileSync('anchor.js','utf8')+'\nconst BOOK='+JSON.stringify(B)+';\n'+fs.readFileSync('reader.js','utf8'),ctx);
 const here=()=>JSON.parse(vm.runInContext('JSON.stringify(here())',ctx));
 function go(id,fraction){vm.runInContext('go('+JSON.stringify({id,fraction})+')',ctx);}
 function event(id,event,value){if(value!==undefined)els[id].value=value;els[id].handlers[event]();}
 function hash(id){location.hash='#'+id;winHandlers.hashchange();}
 return {els,root,here,go,event,hash,props,get y(){return y;}};
}
function near(c,id,f){const here=c.here();same(here.id,id);check(Math.abs(here.fraction-f)<1e-7);}
for(const [w,h] of [[320,600],[390,844],[768,1024],[1280,720]]){
 let mem={},c=session(w,h,mem);
 same(c.y,0);same(c.els.story.children.length,15);same(c.els.nav.children.length,3);
 c.event('theme','change','night');same(c.y,0);same(c.root.dataset.theme,'night');
 for(const id of ids)for(const f of [0,.12,.5,.92]){
  c.go(id,f);near(c,id,f);
  for(const edition of ['long','short']){
   c.event('edition','change',edition);near(c,id,f);
   c.event('larger','click');near(c,id,f);
   c.event('theme','change','paper');near(c,id,f);
   c.event('smaller','click');near(c,id,f);
   c.event('theme','change','night');near(c,id,f);
   same(c.els.link.href,'#'+id);
  }
 }
 c.go('p08',.35);c.event('save','click');c.go('p12',.8);c.event('resume','click');near(c,'p08',.35);
 for(let i=0;i<12;i++)c.event('larger','click');same(c.els.larger.disabled,true);same(c.props['--size'],'29px');near(c,'p08',.35);
 for(let i=0;i<12;i++)c.event('smaller','click');same(c.els.smaller.disabled,true);same(c.props['--size'],'15px');near(c,'p08',.35);
 c=session(w,h,mem,'#p11');near(c,'p11',0);same(c.props['--size'],'15px');same(c.root.dataset.theme,'night');same(c.els.resume.disabled,false);
 c.event('resume','click');near(c,'p08',.35);
 for(const id of ids){c.hash(id);near(c,id,0);}
 c.go('cover',.7);near(c,'cover',.7);c.event('theme','change','sepia');near(c,'cover',.7);c.go('end',.3);near(c,'end',.3);c.event('edition','change','long');near(c,'end',.3);
 c.hash('top');same(c.y,0);
 let broken=session(w,h,{'cup-reader.settings.v1':'[','cup-reader.place.v1':'{"id":"bad","fraction":1}'},'',true);
 same(broken.els.resume.disabled,true);broken.go('p05',.4);broken.event('save','click');check(broken.els.status.textContent.startsWith('Kept until reload:'));broken.go('p08',.2);broken.event('resume','click');near(broken,'p05',.4);
 broken.event('edition','change','long');near(broken,'p05',.4);check(broken.els.status.textContent.includes('not saved'));
}
console.log(ui+' mock reader assertions across four viewport models');
