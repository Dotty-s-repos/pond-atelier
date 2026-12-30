const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),raw=require('./pages.json');let n=0,focus;const ck=(a,b)=>{assert.deepEqual(a,b);n++};
class Node{constructor(tag){this.tag=tag;this.attrs={};this.children=[];this.disabled=false;this.hidden=false;this.textContent=''}append(...x){this.children.push(...x)}setAttribute(k,v){this.attrs[k]=v}removeAttribute(k){delete this.attrs[k]}focus(){focus=this}click(){if(!this.disabled)this.onclick?.()}}
const ids=['rail','art','caption','chapter','title','story','count','back','next','figure','toggle','transcript','source-links'];
const E=Object.fromEntries(ids.map(id=>[id,new Node(id)]));E.toggle.setAttribute('aria-pressed','false');const ctx=vm.createContext({document:{getElementById:id=>E[id],createElement:tag=>new Node(tag)}});
for(const m of fs.readFileSync('read.html','utf8').matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(m[1],ctx);
function check(i,hidden){
 const p=raw[i];ck(E.title.textContent,p.title);ck(E.story.textContent,p.story);ck(E.art.alt,p.alt);ck(E.caption.textContent,p.alt);ck(E.count.textContent,'Page '+(i+1)+' of 4: '+p.title);
 ck(Buffer.from(E.art.src.split(',')[1],'base64').equals(fs.readFileSync(p.file)),true);
 ck(E.rail.children.map(b=>b.attrs['aria-current']==='page'),[0,1,2,3].map(j=>i===j));
 ck(E.back.disabled,i===0);ck(E.next.textContent,i===3?'Start over ↻':'Next page →');
 ck(E.figure.hidden,hidden);ck(E.toggle.attrs['aria-pressed'],String(hidden))
}
check(0,false);for(let i=0;i<4;i++){E.rail.children[i].click();check(i,false);E.toggle.click();check(i,true);for(let j=0;j<4;j++){E.rail.children[j].click();check(j,true);E.next.click();check((j+1)%4,true);if((j+1)%4!==0){E.back.click();check(j,true);if(j===0)ck(focus,E.rail.children[0]);}}
 E.rail.children[i].click();E.toggle.click();check(i,false)
}
ck(E.transcript.children.length,12);
for(let i=0;i<4;i++){ck(E.transcript.children[i*3+1].textContent,raw[i].story);ck(E.transcript.children[i*3+2].textContent,'Illustration: '+raw[i].alt);ck(E['source-links'].children[i].href,raw[i].project);ck(fs.existsSync(raw[i].project),true)}
console.log(n+' mock navigation, accessibility text and asset checks');
