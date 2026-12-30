const assert=require('assert'),fs=require('fs'),vm=require('vm'),m=require('./ornament');
const html=fs.readFileSync(__dirname+'/bench.html','utf8');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);assert.equal(new Set(ids).size,ids.length);
const nodes=Object.fromEntries(ids.map(id=>[id,{value:'',checked:false,innerHTML:'',dataset:{},handlers:{},addEventListener(type,fn){this.handlers[type]=fn}}]));
Object.assign(nodes.palette,{value:'pond'});nodes.lit.checked=true;nodes.background.value='dusk';
const ctx=vm.createContext({document:{getElementById(id){assert.ok(nodes[id],id);return nodes[id]}}});
for(const [,script] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(script,ctx);
let checks=0,unique=new Set();
for(const p of Object.keys(m.palettes))for(const l of [false,true])for(const f of [false,true]){
 nodes.palette.value=p;nodes.palette.handlers.change();nodes.lit.checked=l;nodes.lit.handlers.change();nodes.frost.checked=f;nodes.frost.handlers.change();
 const expected=m.render(p,l,f);unique.add(expected);
 for(const bg of ['dusk','paper','berry']){
  nodes.background.value=bg;nodes.background.handlers.change();
  assert.equal(nodes.preview.innerHTML,expected);
  assert.equal(nodes.preview.dataset.backdrop,bg);
  assert.equal(decodeURIComponent(nodes.download.href.split(',')[1]),expected);
  assert.equal(nodes.download.download,`pocket-frog-${p}-${l?'lit':'unlit'}-${f?'frost':'clear'}.svg`);
  assert.ok(nodes.status.textContent.includes(m.palettes[p].name));
  assert.ok(nodes.status.textContent.includes(l?'star lit':'star unlit'));
  assert.ok(nodes.status.textContent.includes(f?'frosted':'clear'));checks+=7;
 }
}
assert.equal(unique.size,12);checks++;
nodes.reset.handlers.click();assert.equal(nodes.preview.innerHTML,fs.readFileSync(__dirname+'/frog-lantern.svg','utf8'));assert.equal(nodes.preview.dataset.backdrop,'dusk');assert.equal(nodes.frost.checked,false);assert.equal(nodes.lit.checked,true);checks+=4;
for(const x of ['toString','bad','__proto__'])assert.throws(()=>m.render(x,true,false));checks+=3;
console.log(checks+' mocked UI assertions across 36 preview combinations; 12 unique transparent exports.');
