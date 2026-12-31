'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const data=JSON.parse(read('catalog.json'));
const embedded=JSON.parse(read('index.html').match(/<script type="application\/json" id="catalog">([\s\S]*?)<\/script>/)[1]);
assert.deepEqual(embedded,data);
assert.ok(read('index.html').includes('id="randompick"'));
assert.equal(new Set(data.map(i=>i.id)).size,358);
class Node{
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.events={};this.hidden=false;this.disabled=false;this.value='';}
 append(...args){for(const n of args)n.parent=this;this.children.push(...args)}
 prepend(n){n.parent=this;this.children.unshift(n)}
 get firstElementChild(){return this.children[0]}
 get lastElementChild(){return this.children.at(-1)}
 remove(){this.parent.children=this.parent.children.filter(n=>n!==this)}
 replaceChildren(...args){this.children=[];this.append(...args)}
 setAttribute(k,v){this[k]=v}
 addEventListener(k,fn){this.events[k]=fn}
 dispatch(k){this.events[k]?.()}
 focus(){doc.activeElement=this}
 querySelector(selector){
  if(selector==='article:last-child a.go')return this.children.at(-1)?.querySelector('a.go');
  if(selector==='a.go'){
   if(this.tag==='a'&&this.className==='go')return this;
   for(const c of this.children){const got=c.querySelector(selector);if(got)return got;}
  }
  return null;
 }
}
const ids=['catalog','query','format','era','sort','featured','results','empty','more','count','random','chips','total','previews','featurecards','reset','randomcard','randompick'];
const nodes=Object.fromEntries(ids.map(k=>[k,new Node('div')]));
nodes.catalog.textContent=JSON.stringify(embedded);nodes.sort.value='recent';nodes.randompick.hidden=true;
const doc={getElementById:id=>nodes[id],createElement:tag=>new Node(tag),activeElement:null};
let rand=0.85;
const code=process.argv[2]?fs.readFileSync(process.argv[2],'utf8'):read('gallery.js'),ctx=vm.createContext({document:doc,Math:Object.assign(Object.create(Math),{random:()=>rand})});
vm.runInContext(code,ctx);
const titles=()=>nodes.results.children.map(x=>x.querySelector('a.go').href);
const chosen=()=>nodes.randomcard.querySelector('a.go')?.href;
const initial=titles();
assert.equal(initial.length,24);
assert.equal(nodes.count.textContent,'Showing 24 of 358 matching projects');
assert.equal(nodes.randompick.hidden,true);
nodes.random.dispatch('click');
const first=chosen();assert.ok(!initial.includes(first));assert.deepEqual(titles(),initial);
assert.equal(nodes.randomcard.children.length,1);assert.equal(doc.activeElement,nodes.randomcard.querySelector('a.go'));
rand=0.93;nodes.random.dispatch('click');const second=chosen();
assert.notEqual(first,second);assert.ok(!initial.includes(second));assert.deepEqual(titles(),initial);
assert.equal(nodes.randomcard.children.length,1);assert.equal(nodes.randompick.hidden,false);
nodes.more.dispatch('click');assert.equal(titles().length,48);assert.deepEqual(titles().slice(0,24),initial);assert.equal(chosen(),second);
assert.equal(nodes.count.textContent,'Showing 48 of 358 matching projects');
nodes.query.value='agent web field guide';nodes.query.dispatch('input');
assert.equal(nodes.randompick.hidden,true);assert.equal(nodes.randomcard.children.length,0);
assert.equal(titles().length,1);
nodes.random.dispatch('click');assert.equal(chosen(),titles()[0]);nodes.random.dispatch('click');assert.equal(nodes.randomcard.children.length,1);assert.equal(chosen(),titles()[0]);
nodes.query.value='zzpzz-no-result';nodes.query.dispatch('input');
assert.deepEqual(titles(),[]);assert.equal(nodes.random.disabled,true);assert.equal(nodes.randompick.hidden,true);nodes.random.dispatch('click');assert.equal(nodes.randomcard.children.length,0);
nodes.reset.dispatch('click');assert.deepEqual(titles(),initial);assert.equal(doc.activeElement,nodes.query);
nodes.random.dispatch('click');nodes.sort.value='za';nodes.sort.dispatch('change');assert.equal(nodes.randompick.hidden,true);assert.equal(titles().length,24);
console.log('Embedded catalog, repeated random picks, pagination, one/zero results, focus, filter and sort checks passed.');
