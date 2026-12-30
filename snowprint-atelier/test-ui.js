"use strict";
const fs=require("node:fs"),vm=require("node:vm"),A=require("node:assert/strict"),S=require("./model.js");
let n=0,active;const eq=(a,b)=>{n++;A.deepEqual(a,b)};
class E{constructor(text="",data={}){this.children=[];this.dataset=data;this.style={};this.attrs={};this.events={};this.textContent=text;this.innerHTML="";this.disabled=false;this.tabIndex=0;this.value=""}
 appendChild(e){this.children.push(e)} querySelectorAll(s){return this.children}setAttribute(k,v){this.attrs[k]=v}addEventListener(k,f){(this.events[k]??=[]).push(f)}fire(k,e={}){(this.events[k]??[]).forEach(f=>f(e))}click(){if(!this.disabled)this.fire("click")}focus(){active=this;this.fire("focus")}}
let ids={};for(let m of fs.readFileSync("template.html","utf8").matchAll(/id="([^"]+)"/g))ids[m[1]]=new E;
for(let [id,k,items] of [["presets","preset",["swirl","fern","torn","blank"]],["modes","mode",["single","turn","mirror"]],["palette","color",["0","1","2"]],["repairs","repair",["turn","mirror"]]])ids[id].children=items.map(v=>new E(v,{[k]:v}));
vm.runInNewContext(fs.readFileSync("ui.js","utf8"),{window:{Snow:S},document:{getElementById:id=>ids[id],createElement:()=>new E}});
let tiles=ids.grid.children.flatMap(e=>e.children),click=id=>ids[id].click(),choose=(id,i)=>ids[id].children[i].click(),scene=()=>{click("export");return S.importScene(ids.json.value)};
eq(tiles.length,61);eq(tiles.filter(b=>b.tabIndex===0).length,1);eq(ids.sym.textContent,"6/6 rotations agree · 0/6 reflections agree");eq(scene(),S.preset("swirl"));eq(ids.repair.textContent.startsWith("12 minimum changed tiles · 4 closest repairs"),true);
click("apply");eq(scene(),S.repair(S.preset("swirl"),"mirror").cells);eq(ids.apply.disabled,true);eq(active,ids.undo);click("undo");eq(scene(),S.preset("swirl"));eq(active,ids.redo);click("redo");eq(ids.apply.disabled,true);eq(active,ids.undo);
choose("presets",2);eq(ids.repair.textContent.startsWith("2 minimum changed tiles · 1 closest repair"),true);choose("repairs",0);eq(ids.repair.textContent.startsWith("2 minimum changed tiles"),true);click("apply");eq(S.analyze(scene()).rot.length,6);click("undo");eq(scene(),S.preset("torn"));
choose("presets",3);let at=S.INDEX.get("0,0"),corner=S.INDEX.get("2,1");choose("modes",1);choose("palette",2);tiles[corner].focus();tiles[corner].click();eq(scene(),S.paint(S.blank(),corner,2,"turn"));eq(tiles[corner].attrs["aria-label"],"q 2, r 1: Gold, brush affects 6 tiles");choose("modes",2);tiles[corner].click();eq(scene(),S.paint(S.blank(),corner,2,"mirror"));eq(tiles[corner].attrs["aria-label"],"q 2, r 1: Gold, brush affects 12 tiles");
let bad=0;tiles[at].focus();for(let [key,cell] of [["ArrowRight","1,0"],["ArrowDown","1,1"],["x","2,0"],["z","1,1"]]){active.fire("keydown",{key,preventDefault(){bad++}});eq(active,tiles[S.INDEX.get(cell)]);}eq(bad,4);eq(tiles.filter(b=>b.tabIndex===0).length,1);
let b=scene();ids.json.value="{bad";click("import");eq(ids.status.textContent.startsWith("Import refused"),true);eq(scene(),b);ids.json.value=S.exportScene(S.preset("fern"));click("import");eq(scene(),S.preset("fern"));eq(ids.apply.disabled,true);click("undo");eq(scene(),b);
choose("modes",0);choose("palette",1);for(let i=0;i<61;i++){tiles[i].click();eq(scene()[i],1)}eq(S.analyze(scene()).ref.length,6);eq(ids.redo.disabled,true);
console.log(n+" mock UI checks, not Chrome");
