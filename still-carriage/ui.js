(()=>{
const C=window.Carriage,$=id=>document.getElementById(id);let t=0,mode="match",modes=[...$("modes").querySelectorAll("button")];const fmt=n=>Number(n.toFixed(2)).toString();
function render(){let s=C.calc(t,mode);$("time").value=String(t);$("time").setAttribute("aria-valuetext",fmt(s.time)+" seconds");$("sec").textContent=fmt(s.time)+" s";$("world").textContent=fmt(s.world-108)+" units";$("camera").textContent=fmt(s.camera)+" units";$("rel").textContent=fmt(s.relative)+" units from left";$("vel").textContent=(s.velocity>0?"+":"")+fmt(s.velocity)+" units/s";$("verdict").textContent=s.velocity===0?"The red tram stays at the same window position even while both trams travel forward.":s.velocity>0?"The red tram moves forward across the window.":"The red tram drifts backward across the window although it still travels forward on the track.";
 $("scene").innerHTML=C.scene(s,IMAGES);$("scene").setAttribute("aria-label","Coastal window at "+fmt(s.time)+" seconds; red tram left edge "+fmt(s.relative)+", signal posts shift "+fmt(s.camera)+" units backward from their initial world positions.");
 modes.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mode===mode)));$("prev").disabled=t===0;$("next").disabled=t===C.MAX;}
function time(v){t=Math.max(0,Math.min(C.MAX,v));render();}
$("time").addEventListener("input",()=>time(Number($("time").value)));
modes.forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.mode;render()}));
$("prev").addEventListener("click",()=>{time(t-4);if(!$("prev").disabled)return;$("next").focus()});
$("next").addEventListener("click",()=>{time(t+4);if(!$("next").disabled)return;$("prev").focus()});
$("restart").addEventListener("click",()=>time(0));render();
})();
