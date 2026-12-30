const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict"),P=require("./model.js");
let checks=0,active=null;
const eq=(a,b)=>{checks++;assert.deepEqual(a,b)};
class E{constructor(){this.children=[];this.attrs={};this.events={};this.style={};this.dataset={};this.textContent="";this.innerHTML="";this.disabled=false;this.tabIndex=0;this.value=""}
appendChild(e){this.children.push(e)} setAttribute(k,v){this.attrs[k]=v} addEventListener(k,f){(this.events[k]??=[]).push(f)}
fire(k,e={}){for(const f of this.events[k]??[])f(e)} click(){if(!this.disabled)this.fire("click")}focus(){active=this;this.fire("focus")} }
let ids={};for(const id of fs.readFileSync("template.html","utf8").matchAll(/id="([^"]+)"/g))ids[id[1]]=new E;
let doc={getElementById:id=>ids[id],createElement:()=>new E,createTextNode:s=>s};vm.runInNewContext(fs.readFileSync("ui.js","utf8"),{window:{Pond:P},document:doc});
let c=i=>ids.grid.children[i],p=i=>ids.palette.children[i],click=id=>ids[id].click(),scene=()=>{click("export");return P.importScene(ids.json.value)};
eq(ids.grid.children.length,64);eq(ids.palette.children.length,10);eq(ids.down.disabled,true);eq(ids.undo.disabled,true);eq(scene(),P.cottage());eq(ids.viewText.textContent,"Southeast view · daylight");
let original=ids.view.innerHTML;for(let i=0;i<4;i++)click("right");eq(ids.view.innerHTML,original);click("left");eq(ids.viewText.textContent,"Southwest view · daylight");click("right");click("light");eq(ids.light.attrs["aria-pressed"],"true");eq(ids.view.innerHTML,P.svg(P.cottage(),0,"dusk"));click("light");eq(ids.view.innerHTML,original);
for(let i=0;i<6;i++)click("up");eq(ids.up.disabled,true);eq(active,ids.down);eq(ids.level.textContent,"Layer 7 of 7");p(6).click();c(63).click();let edited=P.set(P.cottage(),7,7,6,6);eq(scene(),edited);eq(c(63).attrs["aria-label"],"Row 8, column 8, layer 7: Lantern");eq(c(63).tabIndex,0);
click("undo");eq(scene(),P.cottage());eq(ids.undo.disabled,true);eq(active,ids.redo);click("redo");eq(scene(),edited);eq(ids.redo.disabled,true);eq(active,ids.undo);
let prevent=0;c(63).focus();c(63).fire("keydown",{key:"ArrowUp",preventDefault(){prevent++}});eq(active,c(55));c(55).fire("keydown",{key:"ArrowLeft",preventDefault(){prevent++}});eq(active,c(54));eq(prevent,2);eq(ids.grid.children.filter(x=>x.tabIndex===0).length,1);c(54).click();edited=P.set(edited,6,6,6,6);eq(scene(),edited);
p(0).click();c(54).click();edited=P.set(edited,6,6,6,0);eq(scene(),edited);click("undo");eq(scene(),P.set(edited,6,6,6,6));
click("empty");eq(scene(),P.blank());click("undo");eq(scene(),P.set(edited,6,6,6,6));click("original");eq(scene(),P.cottage());
ids.json.value="{bad";click("import");eq(ids.status.textContent.startsWith("Import refused"),true);eq(scene(),P.cottage());
ids.json.value=P.exportScene(edited);click("import");eq(scene(),edited);click("undo");eq(scene(),P.cottage());
for(let i=0;i<6;i++)click("down");eq(ids.down.disabled,true);eq(active,ids.up);eq(ids.level.textContent,"Layer 1 of 7");
for(let i=0;i<64;i++){p(i%10).click();c(i).click();eq(scene()[i],i%10)}
eq(ids.redo.disabled,true);eq(ids.grid.children.filter(x=>x.tabIndex===0).length,1);
console.log(checks+" mock-DOM checks; not Chrome");
