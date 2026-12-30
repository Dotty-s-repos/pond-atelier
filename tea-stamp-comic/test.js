const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict'),pages=require('./pages.json');let checks=0,listener;
const eq=(a,b)=>{assert.deepEqual(a,b);checks++};
class Node{constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.hidden=false;this.textContent=''}
appendChild(n){this.children.push(n);return n}setAttribute(k,v){this.attrs[k]=v}click(){document.activeElement=this;this.onclick?.()}contains(n){return n===this||this.children.some(x=>x.contains(n))}}
const nodes=new Map(),document={activeElement:null,getElementById(id){if(!nodes.has(id))nodes.set(id,new Node('div'));return nodes.get(id)},createElement:t=>new Node(t),addEventListener:(k,f)=>{eq(k,'keydown');listener=f}};
const ctx=vm.createContext({document});for(const [,code] of fs.readFileSync('comic.html','utf8').matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(code,ctx);
const n=id=>nodes.get(id),read=expr=>JSON.parse(vm.runInContext('JSON.stringify('+expr+')',ctx));
const articles=n('comic').children,buttons=n('jumps').children;
eq(articles.length,4);eq(buttons.length,4);
for(let i=0;i<4;i++){let p=pages[i],a=articles[i],img=a.children[0],copy=a.children[1];eq(img.alt,p.alt);eq(Buffer.from(img.src.split(',')[1],'base64'),fs.readFileSync(p.file));eq(copy.children[1].textContent,p.title);eq(copy.children[2].textContent,p.story);eq(copy.children[3].textContent,p.dialogue);eq(copy.children[4].children[1].textContent,p.alt);eq(copy.children[5].attrs.href,p.project);eq(a.attrs['aria-labelledby'],'panel-'+(i+1))}
function view(i){eq(read('active'),i);eq(n('all').attrs['aria-pressed'],String(i===null));for(let j=0;j<4;j++){eq(articles[j].hidden,i!==null&&j!==i);eq(buttons[j].attrs['aria-pressed'],String(j===i))}eq(n('status').textContent,i===null?'All four panels.':'Panel '+(i+1)+' of 4: '+pages[i].title)}
view(null);for(let i=0;i<4;i++){buttons[i].click();view(i)}n('next').click();view(0);n('prev').click();view(3);n('all').click();view(null);n('prev').click();view(3);n('all').click();n('next').click();view(0);
document.getElementById('controls').appendChild(n('prev'));n('controls').appendChild(n('next'));n('controls').appendChild(n('all'));n('controls').appendChild(n('jumps'));document.activeElement=buttons[0];let prevented=0;listener({key:'ArrowRight',preventDefault:()=>prevented++});view(1);eq(prevented,1);document.activeElement=articles[1];listener({key:'ArrowLeft',preventDefault:()=>prevented++});view(1);eq(prevented,1);
console.log(checks+' actual-inline-script mock UI and embedded art checks passed')
