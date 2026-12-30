"use strict";const $=id=>document.getElementById(id),M=PocketPals, roles=DATA.roles, creatures=DATA.creatures;
let variants=creatures.map(()=>false),custom={};
$("gallery").innerHTML=creatures.map((c,i)=>'<article class="card"><h3>'+c.name+'</h3><div class="art" id="art'+i+'" role="img"></div><span class="tag" id="tag'+i+'"></span><strong>'+c.habitat+'</strong><p>'+c.bio+'</p><span id="count'+i+'" class="muted count"></span><button id="toggle'+i+'"></button></article>').join("");
function paint(i){
 let c=creatures[i],shiny=variants[i],v=shiny?"shiny":"normal",counts=M.counts(c.grid);
 $("art"+i).innerHTML=M.svg(c.grid,c[v],roles);$("art"+i).setAttribute("aria-label",c.description+", "+(shiny?"alternate":"usual")+" palette");
 $("tag"+i).textContent=shiny?"Alternate colours":"Usual colours";
 $("count"+i).textContent=(256-(counts["."]||0))+" opaque pixels · 6 roles";
 let b=$("toggle"+i);b.textContent=(shiny?"Show usual colours of ":"Show alternate colours of ")+c.name;b.setAttribute("aria-pressed",String(shiny));
}
for(let i=0;i<creatures.length;i++){paint(i);$("toggle"+i).addEventListener("click",()=>{variants[i]=!variants[i];paint(i);});}
$("allNormal").addEventListener("click",()=>{variants.fill(false);creatures.forEach((_,i)=>paint(i));});
$("allShiny").addEventListener("click",()=>{variants.fill(true);creatures.forEach((_,i)=>paint(i));});
$("creature").innerHTML=creatures.map((c,i)=>'<option value="'+i+'">'+c.name+'</option>').join("");
$("role").innerHTML+=[...Object.entries(roles)].map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join("");
$("colors").innerHTML=Object.entries(roles).map(([k,v])=>'<label>'+v+'<input type="color" id="color'+k+'"></label>').join("");
function render(){
 let c=creatures[Number($("creature").value)],role=$("role").value,counts=M.counts(c.grid),col=M.collisions(custom,roles);
 $("customArt").innerHTML=M.svg(c.grid,custom,roles,role);$("customArt").setAttribute("aria-label",c.description+(role==="all"?", custom palette":", only "+roles[role]+" highlighted"));
 $("customInfo").textContent=c.name+": "+(role==="all"?(256-counts["."])+" opaque pixels":counts[role]+" pixels in "+roles[role]);
 $("warning").textContent=col.length?"Matching role colours: "+col.map(a=>a.join(" + ")).join("; ")+". Their indexed roles remain distinct.":"All six role colours are different. Shape and transparent pixels unchanged.";
 $("paletteJson").value=JSON.stringify({creature:c.id,base:$("variant").value,palette:M.valid(custom,roles)},null,2);
}
function reset(){let c=creatures[Number($("creature").value)];custom={...c[$("variant").value]};for(let [k,v] of Object.entries(custom))$("color"+k).value=v;render();}
for(let k of Object.keys(roles))$("color"+k).addEventListener("input",()=>{custom[k]=$("color"+k).value;render();});
$("creature").addEventListener("change",reset);$("variant").addEventListener("change",reset);$("role").addEventListener("change",render);$("reset").addEventListener("click",reset);
$("creature").value="0";$("variant").value="normal";$("role").value="all";reset();
