const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const html=fs.readFileSync('view.html','utf8'),scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);assert.equal(scripts.length,2);
assert.equal(scripts[0],fs.readFileSync('orbit.js','utf8'));assert.equal(scripts[1],fs.readFileSync('ui.js','utf8'));
class Elem{
 constructor(action){this.dataset={action};this.attrs={};this.handlers={};this.textContent='';this.innerHTML=''}
 setAttribute(k,v){this.attrs[k]=v}
 addEventListener(k,v){this.handlers[k]=v}
}
const field=new Elem(),art=new Elem(),status=new Elem(),actions=['left','right','up','down','in','out','front','back','top','reset'],buttons=Object.fromEntries(actions.map(x=>[x,new Elem(x)]));
const ctx=vm.createContext({document:{getElementById(id){return {field,art,readout:status}[id]},querySelectorAll(){return Object.values(buttons)}}});scripts.forEach(s=>vm.runInContext(s,ctx));
let checks=0;
function check(s){assert.equal(status.textContent,ctx.Wick.describe(s));assert.equal(art.innerHTML,ctx.Wick.render(s));checks+=2}
function click(k){buttons[k].handlers.click({target:buttons[k]})}
function key(k,target=field,opts={}){let prevented=false;field.handlers.keydown({key:k,target,preventDefault(){prevented=true},...opts});return prevented}
check({az:30,el:15,zoom:100});click('front');check({az:0,el:0,zoom:100});assert.equal(buttons.down.attrs['aria-disabled'],'true');
assert.equal(key('ArrowLeft'),true);check({az:345,el:0,zoom:100});
assert.equal(key('ArrowRight'),true);check({az:0,el:0,zoom:100});
assert.equal(key('ArrowUp',buttons.front),false);check({az:0,el:0,zoom:100});
assert.equal(key('ArrowRight',field,{ctrlKey:true}),false);assert.equal(key('Tab'),false);assert.equal(key(' '),false);
for(let i=0;i<10;i++)click('up');check({az:0,el:60,zoom:100});assert.equal(buttons.up.attrs['aria-disabled'],'true');
for(let i=0;i<10;i++)key('+');check({az:0,el:60,zoom:150});assert.equal(buttons.in.attrs['aria-disabled'],'true');
for(let i=0;i<10;i++)key('-');check({az:0,el:60,zoom:70});assert.equal(buttons.out.attrs['aria-disabled'],'true');
click('back');check({az:180,el:0,zoom:100});click('top');check({az:30,el:60,zoom:80});
assert.equal(key('Home'),true);check({az:30,el:15,zoom:100});
assert.ok(/role="status" aria-live="polite"/.test(html));assert.ok(/id="field" role="region" tabindex="0"/.test(html));
assert.ok(/id="art" aria-hidden="true"/.test(html));assert.equal((html.match(/data-action="/g)||[]).length,10);
console.log(checks+' exact rendered-state checks; keyboard scope, presets, bounds, Tab/Space preservation, live text, native controls passed (mock DOM)');
