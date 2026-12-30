const assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs");
const p=require("node:path");
const html=fs.readFileSync(p.join(__dirname,"index.html"),"utf8");
const buttons={};
function node(id,value=""){const n={value,textContent:"",innerHTML:"",disabled:false,events:{},addEventListener(k,f){this.events[k]=f;}};buttons[id]=n;return n;}
for(const [id,v] of Object.entries({speech:"A VERY LONG MESSAGE WITH A FROG.\n🦆",w:"23",h:"7",gap:"1",lg:"2",wv:"",hv:"",gv:"",lv:"",art:"",transcript:"",full:"",status:"",fit:"",warn:"",prev:"",next:"",error:""}))node(id,v);
const ctx=vm.createContext({document:{getElementById:id=>{assert.ok(buttons[id]);return buttons[id]}}});
for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(m[1],ctx);
let text=[],count=0;for(;;){
 assert.ok(buttons.art.innerHTML.includes('viewBox="0 0 23 7"'));
 text.push(buttons.transcript.textContent);count++;
 if(buttons.next.disabled)break;
 buttons.next.events.click();assert.ok(count<100);
}
assert.equal(text.join(""),buttons.speech.value);
assert.match(buttons.warn.textContent,/1 unsupported/);
assert.ok(buttons.prev.disabled===false);
buttons.prev.events.click();assert.notEqual(buttons.transcript.textContent,text.at(-1));
buttons.w.value="180";buttons.w.events.input();assert.match(buttons.status.textContent,/^Page 1 of /);
buttons.speech.value="x".repeat(2001);buttons.speech.events.input();assert.match(buttons.error.textContent,/Maximum/);assert.ok(buttons.prev.disabled&&buttons.next.disabled);assert.equal(buttons.transcript.textContent,"");
buttons.speech.value="A";buttons.speech.events.input();assert.equal(buttons.error.textContent,"");assert.equal(buttons.transcript.textContent,"A");assert.equal(buttons.full.textContent,"A");assert.ok(buttons.prev.disabled&&buttons.next.disabled);
console.log("Actual inline script mock: "+count+" pages, reconstruction, navigation, missing glyph, dimensions, error and recovery passed.");
