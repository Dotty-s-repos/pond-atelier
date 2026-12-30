'use strict'
const assert=require('node:assert/strict'), fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const f=JSON.parse(fs.readFileSync(__dirname+'/frames.json','utf8'));
const events={},nodes={};
for(const id of ['frame','status','prev','play','next','scrub'])nodes[id]={attributes:{},addEventListener(t,cb){events[id+':'+t]=cb},setAttribute(k,v){this.attributes[k]=v}};
let pending=null,seq=0;
const context={document:{getElementById:k=>nodes[k]},setTimeout(cb,ms){assert(!pending);pending={cb,ms,id:++seq};return seq},clearTimeout(id){assert(pending?.id===id);pending=null}};
vm.runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],context);
let checks=0;
function at(i){assert.equal(nodes.frame.src,f.frames[i].image);assert.equal(nodes.scrub.value,String(i));assert.equal(nodes.status.textContent,'Frame '+(i+1)+' / 16 · '+f.frames[i].duration+' ms');checks+=3}
function event(id,t='click'){events[id+':'+t]()}
at(0);event('prev');at(15);event('next');at(0);assert.equal(pending,null);
event('play');assert.equal(nodes.play.attributes['aria-pressed'],'true');assert.equal(nodes.status.attributes['aria-live'],'off');
for(let i=0;i<32;i++){assert.equal(pending.ms,f.frames[i%16].duration);const cb=pending.cb;pending=null;cb();at((i+1)%16);checks++}
event('play');assert.equal(pending,null);assert.equal(nodes.play.attributes['aria-pressed'],'false');assert.equal(nodes.status.attributes['aria-live'],'polite');
for(let i=0;i<16;i++){event('play');nodes.scrub.value=String(i);event('scrub','input');at(i);assert.equal(pending,null);checks++}
event('play');event('next');at(0);assert.equal(pending,null);
console.log(checks+' inline viewer state/timing checks passed');
