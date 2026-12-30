"use strict";
const S=require("./model.js"),fs=require("node:fs"),vm=require("node:vm"),A=require("node:assert/strict");let n=0,active;
const eq=(a,b)=>{n++;A.deepEqual(a,b)};
class E{constructor(m){this.dataset={mode:m};this.children=[];this.attrs={};this.events={};this.textContent="";this.innerHTML="";this.disabled=false;this.value="";}querySelectorAll(){return this.children}setAttribute(k,v){this.attrs[k]=v}addEventListener(k,f){(this.events[k]??=[]).push(f)}fire(k){for(let f of this.events[k]??[])f()}click(){if(!this.disabled)this.fire("click")}focus(){active=this}}
let ids={};for(let e of fs.readFileSync("template.html","utf8").matchAll(/id="([^"]+)"/g))ids[e[1]]=new E;
ids.modes.children=["ground","match","fast"].map(m=>new E(m));let images=Object.fromEntries(["sea","carriage","pole","window"].map(x=>[x,x]));
vm.runInNewContext(fs.readFileSync("ui.js","utf8"),{window:{Carriage:S},document:{getElementById:id=>ids[id]},IMAGES:images});
eq(ids.sec.textContent,"0 s");eq(ids.vel.textContent,"0 units/s");eq(ids.prev.disabled,true);eq(ids.modes.children[1].attrs["aria-pressed"],"true");
function check(mode,t){let s=S.calc(t,mode);eq(ids.rel.textContent,s.relative+" units from left");eq(ids.world.textContent,(s.world-108)+" units");eq(ids.camera.textContent,s.camera+" units");eq(ids.scene.innerHTML,S.scene(s,images));eq(ids.sec.textContent,s.time+" s");eq(ids.time.attrs["aria-valuetext"],s.time+" seconds");eq(ids.prev.disabled,t===0);eq(ids.next.disabled,t===48)}
for(let [i,m] of ["ground","match","fast"].entries()){ids.modes.children[i].click();eq(ids.modes.children[i].attrs["aria-pressed"],"true");for(let t=0;t<=48;t++){ids.time.value=String(t);ids.time.fire("input");check(m,t)}}
ids.prev.click();check("fast",44);ids.next.click();eq(active,ids.prev);check("fast",48);ids.restart.click();check("fast",0);ids.next.click();ids.prev.click();eq(active,ids.next);
eq(ids.verdict.textContent.includes("drifts backward"),true);ids.modes.children[0].click();eq(ids.verdict.textContent.includes("moves forward"),true);ids.modes.children[1].click();eq(ids.verdict.textContent.includes("same window position"),true);
console.log(n+" mock UI assertions, not Chrome");
