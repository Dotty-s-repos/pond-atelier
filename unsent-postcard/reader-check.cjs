const fs = require('node:fs'), assert = require('node:assert/strict'), vm = require('node:vm');
const html=fs.readFileSync('read.html','utf8');
const match=id=>html.match(new RegExp('<script type="application/json" id="'+id+'">([\\s\\S]*?)</script>'))[1];
const story=JSON.parse(match('story')), plates=JSON.parse(match('plates'));
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];
assert.deepEqual(story,JSON.parse(fs.readFileSync('story.json','utf8')));
for(const [name,uri] of Object.entries(plates))assert.deepEqual(Buffer.from(uri.split(',')[1],'base64'),fs.readFileSync(name));
let tests=0;
function check(a,b,desc){assert.deepEqual(a,b,desc); tests++;}
function boot(){
 const d={activeElement:null};
 class Element{
  constructor(tag='div'){this.tagName=tag.toUpperCase();this.textContent='';this.children=[];this.parentNode=null;this.events={};this.hidden=false;}
  replaceChildren(...kids){for(let c of this.children)c.parentNode=null;this.children=kids;for(let c of kids)c.parentNode=this;}
  addEventListener(name,fn){this.events[name]=fn}
  click(){this.events.click?.();}
  focus(){d.activeElement=this;}
 }
 let ids={}; for(let id of ['story','plates','heading','body','plate','choices','return','chapter','choicePrompt','end'])ids[id]=new Element();
 ids.story.textContent=match('story');ids.plates.textContent=match('plates');ids.heading.tagName='H2';ids.plate.tagName='IMG';ids.return.tagName='BUTTON';
 d.getElementById=id=>ids[id];d.createElement=t=>new Element(t);
 vm.runInNewContext(src,{document:d});
 return {ids,d};
}
function verify(ctx,key,focused=true){
 const {ids,d}=ctx,s=story.scenes[key],ended=!s.choices.length;
 check(ids.heading.textContent,s.heading,'heading');
 check(ids.body.children.map(p=>p.textContent),s.body,'paragraphs');
 check(ids.body.children.every(p=>p.tagName==='P'),true,'native paragraphs');
 check(ids.plate.src,plates[s.art],'art');
 check(ids.plate.alt,s.alt,'art alt');
 check(ids.chapter.textContent,ended?'The reply':'The choice','chapter');
 check(ids.choices.children.map(b=>b.textContent),s.choices.map(c=>c.label),'labels');
 check(ids.choices.children.every(b=>b.tagName==='BUTTON'&&b.type==='button'),true,'native buttons');
 for(let k of ['choicePrompt','choices'])check(ids[k].hidden,ended,k);
 for(let k of ['end','return'])check(ids[k].hidden,!ended,k);
 check(d.activeElement,focused?ids.heading:null,'focus');
}
for(const order of [[0,1],[1,0],[0,0],[1,1]]){
 const ctx=boot(),{ids}=ctx;
 verify(ctx,'counter',false);
 for(let i of order){
  const button=ids.choices.children[i],stale=ids.choices.children[1-i];
  button.click();
  const target=story.scenes.counter.choices[i].to;
  verify(ctx,target);
  stale.click();verify(ctx,target); // old detached button may never change scene
  ids.return.click();verify(ctx,'counter');
  stale.click();verify(ctx,'counter'); // detached even after returning
  ids.return.click();verify(ctx,'counter'); // hidden return does not reset
 }
}
console.log(tests,'exact-page mock DOM assertions across both reading orders, repeat paths, focus and detached controls');
