const vm=require("vm"),fs=require("fs"),assert=require("node:assert/strict"),DATA=require("./sprites.json"),PocketPals=require("./model");let checks=0,els={};const check=x=>{assert(x);checks++;};
const doc={getElementById:k=>els[k]??=( {value:"",textContent:"",innerHTML:"",attributes:{},events:{},setAttribute(k,v){this.attributes[k]=v;},addEventListener(k,f){this.events[k]=f;}})};
vm.runInNewContext(fs.readFileSync("ui.js","utf8"),{document:doc,DATA,PocketPals});
const click=k=>els[k].events.click(),change=(k,v,event="change")=>{els[k].value=String(v);els[k].events[event]();};
for(let i=0;i<4;i++){let usual=els["art"+i].innerHTML;click("toggle"+i);check(els["toggle"+i].attributes["aria-pressed"]==="true");check(usual!==els["art"+i].innerHTML);click("toggle"+i);check(usual===els["art"+i].innerHTML);}
click("allShiny");for(let i=0;i<4;i++)check(els["toggle"+i].attributes["aria-pressed"]==="true");click("allNormal");for(let i=0;i<4;i++)check(els["toggle"+i].attributes["aria-pressed"]==="false");
for(let i=0;i<4;i++){change("creature",i);for(let v of ["normal","shiny"]){change("variant",v);let c=DATA.creatures[i];check(JSON.stringify(JSON.parse(els.paletteJson.value).palette)===JSON.stringify(c[v]));for(let k in DATA.roles){change("role",k);check(els.customInfo.textContent.includes(PocketPals.counts(c.grid)[k]+" pixels"));change("color"+k,"#010203","input");check(JSON.parse(els.paletteJson.value).palette[k]==="#010203");}
check(els.warning.textContent.includes("Matching role colours"));click("reset");check(els.warning.textContent.includes("All six role colours"));change("role","all");check(els.customArt.attributes["aria-label"].includes("custom palette"));}}
console.log(checks+" mock UI checks for 4 toggles, all palettes, all roles and collision warning");
