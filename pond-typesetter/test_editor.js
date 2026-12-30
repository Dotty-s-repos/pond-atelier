"use strict";
const fs=require("fs"),vm=require("vm"),assert=require("assert/strict"),M=require("./model.js");
const html=fs.readFileSync("index.html","utf8");
const fontText=html.match(/<script id="font-data" type="application\/json">([\s\S]*?)<\/script>/)[1];
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);assert.equal(scripts.length,2);
const original=M.readFont(fontText);
const nodes=new Map(),downloads=[],urls=new Map();let focus=null,id=0;
class Element{
 constructor(tag){this.tagName=tag;this.value="";this.checked=false;this.children=[];this.selectedIndex=tag==="select"?-1:0;this.textContent="";this.attrs={};this.events={};this.files=[];this.hidden=false;this.disabled=false;}
 setAttribute(k,v){this.attrs[k]=String(v)}
 getAttribute(k){return this.attrs[k]??null}
 removeAttribute(k){delete this.attrs[k];if(k==="src")this.src=""}
 appendChild(n){this.children.push(n);if(n.id)nodes.set(n.id,n);if(this.tagName==="select"&&this.selectedIndex<0)this.selectedIndex=0;return n}
 addEventListener(k,f){(this.events[k]??=[]).push(f)}
 fire(k,e={}){return Promise.all((this.events[k]??[]).map(f=>f({preventDefault(){},...e})))}
 click(){if(this.disabled)return;if(this.tagName==="a")downloads.push({filename:this.download,blob:urls.get(this.href)});else return this.fire("click")}
 focus(){focus=this.id;return this.fire("focus")}
 remove(){}
}
const document={body:new Element("body"),getElementById:k=>{assert.ok(nodes.has(k),k);return nodes.get(k)},createElement:t=>new Element(t)};
for(let m of html.matchAll(/<([a-z]+)\b([^>]*?\bid="([^"]+)"[^>]*)>/g)){
 if(nodes.has(m[3]))throw Error("Duplicate id: "+m[3]);
 const e=new Element(m[1]);e.id=m[3];let val=m[2].match(/\bvalue="([^"]*)"/);if(val)e.value=val[1];nodes.set(e.id,e);
}
let $=k=>document.getElementById(k);
$("font-data").textContent=fontText;$("text").value="POND POST\nOPEN 7-9";$("align").value="center";
const context=vm.createContext({document,Blob,URL:{createObjectURL(b){const k="blob:test/"+(++id);urls.set(k,b);return k},revokeObjectURL(){}},setTimeout:()=>0,encodeURIComponent});
for(let js of scripts)vm.runInContext(js,context);
let checks=0;
function eq(a,b){assert.deepEqual(a,b);checks++}
function preview(font=original){let r=M.layout(font,$("text").value,+$("gap").value,+$("linegap").value,$("align").value);eq($("ascii").textContent,M.ascii(r));eq(decodeURIComponent($("preview").src.split(",")[1]),M.svg(r,+$("scale").value,$("ink").value,$("paper").value));eq($("save-svg").disabled,false);eq($("save-text").disabled,false);return r}
async function main(){
 preview();eq($("glyph").children.length,45);eq($("grid").children.length,35);eq($("undo").disabled,true);eq($("redo").disabled,true);
 for(let i=0;i<M.keys.length;i++){const k=M.keys[i];$("glyph").selectedIndex=i;await $("glyph").fire("change");for(let j=0;j<35;j++){eq($("cell-"+j).getAttribute("aria-pressed"),String(original.glyphs[k][Math.floor(j/5)][j%5]==="1"));}}
 $("glyph").selectedIndex=0;await $("glyph").fire("change");await $("cell-0").click();
 const changed=M.setPixel(original,"A",0,0,true);eq($("cell-0").getAttribute("aria-pressed"),"true");$("text").value="A";await $("text").fire("input");preview(changed);
 await $("undo").click();preview();eq($("redo").disabled,false);
 await $("redo").click();preview(changed);await $("reset-glyph").click();preview();
 await $("clear-glyph").click();let blank=M.readFont(original);blank.glyphs.A=Array(7).fill("00000");preview(blank);await $("undo").click();preview();
 await $("cell-0").fire("keydown",{key:"ArrowRight"});eq(focus,"cell-1");eq($("cell-1").tabIndex,0);await $("cell-1").fire("keydown",{key:"ArrowDown"});eq(focus,"cell-6");await $("cell-6").fire("keydown",{key:"Home"});eq(focus,"cell-5");
 for(let id of ["sample-frog","sample-alphabet","sample-post"]){await $(id).click();preview()}
 for(let a of ["left","center","right"]){$("align").value=a;await $("align").fire("change");for(let g=0;g<=5;g++){ $("gap").value=String(g);await $("gap").fire("input");preview();}}
 $("linegap").value="5";await $("linegap").fire("input");$("scale").value="32";await $("scale").fire("input");$("ink").value="#ffffff";await $("ink").fire("input");$("paper").value="#000000";await $("paper").fire("input");preview();
 $("actual-size").checked=true;await $("actual-size").fire("change");eq($("preview-box").className,"preview");$("actual-size").checked=false;await $("actual-size").fire("change");eq($("preview-box").className,"preview fit");
 for(let t of ["A".repeat(241),"\n".repeat(12)]){$("text").value=t;await $("text").fire("input");eq($("preview").hidden,true);eq($("save-svg").disabled,true);eq($("ascii").textContent,"");}
 $("text").value="FROG 🐸";await $("text").fire("input");eq(preview().replacements,1);
 $("font-import").value="{bad}";await $("import").click();eq($("import-error").textContent.startsWith("Could not import"),true);preview();
 $("font-import").value=M.serialize(changed);await $("import").click();eq($("import-error").textContent,"");$("text").value="A";await $("text").fire("input");preview(changed);
 $("font-file").files=[{size:10,text:async()=>M.serialize(original)}];await $("font-file").fire("change");preview();eq($("font-file").value,"");
 $("font-file").files=[{size:33000,text:async()=>M.serialize(changed)}];await $("font-file").fire("change");eq($("import-error").textContent.includes("too large"),true);preview();
 await $("font-save").click();await $("save-svg").click();await $("save-text").click();eq(downloads.map(d=>d.filename),["pond-font.json","pond-sign.svg","pond-sign.txt"]);eq(await downloads[0].blob.text(),M.serialize(original));eq(await downloads[1].blob.text(),M.svg(M.layout(original,"A",5,5,"right"),32,"#ffffff","#000000"));eq(await downloads[2].blob.text(),M.ascii(M.layout(original,"A",5,5,"right")));
 for(let i=0;i<70;i++)await $("cell-0").click();eq($("history").textContent,"64 undo · 0 redo");
 for(let i=0;i<64;i++)await $("undo").click();eq($("undo").disabled,true);eq($("history").textContent,"0 undo · 64 redo");for(let i=0;i<64;i++)await $("redo").click();eq($("redo").disabled,true);
 await $("undo").click();await $("cell-1").click();eq($("redo").disabled,true);
 console.log("Actual inline DOM-mock assertions:",checks);
}
main().catch(e=>{console.error(e);process.exitCode=1})
