'user strict';
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8'),model=require('./model.js'),art=require('./art/frog.json');
let checks=0;const check=(x,y)=>{assert.deepStrictEqual(x,y);checks++;};
class Mock{
  constructor(){this.attrs={};this.events={};this.content='';this.selected=false;this.classList={toggle:(_,v)=>{this.selected=v;}};}
  setAttribute(k,v){this.attrs[k]=v;}
  addEventListener(k,fn){this.events[k]=fn;}
  fire(k){return this.events[k]({target:this});}
  click(){if(this.download)downloads.push({name:this.download,url:this.href});else this.fire('click');}
  remove(){}
}
const elements=Object.fromEntries([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>[m[1],new Mock()]));
const lanes=Array.from({length:4},()=>new Mock()),document=new Mock();
document.getElementById=id=>elements[id];document.querySelectorAll=q=>{check(q,'.swatch');return lanes;};
document.createElement=()=>new Mock();document.body={appendChild(){}};
const downloads=[],blobs=[],removed=[];let t=0;const timers=new Map();
const context=vm.createContext({document,URL:{createObjectURL:b=>{blobs.push(b);return 'blob:'+blobs.length},revokeObjectURL:s=>removed.push(s)},Blob:class{constructor(parts,args){this.text=parts.join('');this.type=args.type;}},setTimeout:fn=>fn(),setInterval:fn=>{timers.set(++t,fn);return t;},clearInterval:id=>timers.delete(id)});
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],context);
const rows=model.encode(art.frames),palette={...art.palette,'#':'#182a2d'};
function state(k,all){
  check(elements.phase.value,String(k));check(elements.position.textContent,(k+1)+' / 4');
  check(elements['stripe-view'].innerHTML,model.svg(all?rows:model.mask(rows,4,k),palette,3,12));
  check(elements['clean-view'].innerHTML,model.svg(art.frames[k],palette,12,12));
  check(elements['pose-label'].textContent,art.labels[k]);check(elements.show.attrs['aria-pressed'],String(all));
  check(lanes.map(l=>l.selected),lanes.map((_,j)=>all||k===j));
}
state(0,false);elements.next.click();state(1,false);
elements.prev.click();elements.prev.click();state(3,false);
elements.phase.value='2';elements.phase.fire('input');state(2,false);
elements.show.click();state(2,true);
elements.next.click();state(3,true);
elements.play.click();state(3,false);check(timers.size,1);
const announcement=elements.announcement.textContent;
[...timers.values()][0]();state(0,false);check(elements.announcement.textContent,announcement);
elements.play.click();check(timers.size,0);check(elements.play.attrs['aria-pressed'],'false');
elements.play.click();elements.next.click();check(timers.size,0);state(1,false);
elements.play.click();document.hidden=true;document.fire('visibilitychange');check(timers.size,0);
elements['save-strip'].click();check(downloads[0].name,'pond-shutter-composite.svg');check(blobs[0].text,model.svg(rows,palette,3,12));
elements['save-frame'].click();check(downloads[1].name,'pond-shutter-frame-2.svg');check(blobs[1].text,model.svg(art.frames[1],palette,12,12));check(removed.length,2);
console.log(checks+' actual-inline script mock assertions passed (not real browser).');
