(function(){
"use strict";
const $=id=>document.getElementById(id),m=FrogLantern;
function update(){
 const p=$("palette").value,l=$("lit").checked,f=$("frost").checked;
 const svg=m.render(p,l,f);
 $("preview").innerHTML=svg;
 $("preview").dataset.backdrop=$("background").value;
 $("status").textContent=m.palettes[p].name+" · "+(l?"star lit":"star unlit")+" · "+(f?"frosted":"clear")+" glass";
 $("download").href="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
 $("download").download="pocket-frog-"+p+"-"+(l?"lit":"unlit")+"-"+(f?"frost":"clear")+".svg";
}
for(const id of ["palette","lit","frost","background"])$(id).addEventListener("change",update);
$("reset").addEventListener("click",()=>{
 $("palette").value="pond";$("lit").checked=true;$("frost").checked=false;$("background").value="dusk";update()
});
update();
})();
