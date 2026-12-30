(function(){
"use strict";
const get=id=>document.getElementById(id), {LAST,FPS,position}=PocketSnow;
const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
const art=get("still"), moving=get("moving"), seek=get("seek"), shake=get("shake");
const pause=get("pause"), reset=get("reset"), state=get("state"), reduce=get("reduce");
const frameLabel=get("frame-number");
let f=0, timer=null, reduced=motion.matches, sprites=snow.flakes.map((_,i)=>get("s"+i));
function clear(){if(timer!==null){clearInterval(timer);timer=null;}}
function label(message){state.textContent=message;}
function render(){
 const rest=f===0||f===LAST;
 art.hidden=!rest; moving.hidden=rest;
 if(!rest) snow.flakes.forEach((flake,i)=>{
  const [x,y]=position(flake,i,f,snow.globe), r=flake.radius;
  sprites[i].setAttribute("x",x-r);sprites[i].setAttribute("y",y-r);
 });
 seek.value=String(f);
 const seconds=(f/FPS).toFixed(2);
 seek.setAttribute("aria-valuetext",rest?"Still":seconds+" of 6 seconds");
 frameLabel.textContent=rest?"Still":seconds+" / 6 s";
 shake.textContent=reduced?"Show stirred snow":"Shake the globe";
 pause.disabled=reduced||f===0||f===LAST;
 pause.textContent=timer!==null?"Pause":"Resume";
 reduce.checked=reduced;
}
function start(){
 clear();
 if(reduced){f=72;label("Stirred snow, shown as a still.");render();return;}
 if(f===LAST)f=0;
 timer=setInterval(()=>{
  f++;
  if(f>=LAST){f=LAST;clear();label("The snow has settled again.");}
  render();
 },1000/FPS);
 label("The snow is swirling.");render();
}
shake.addEventListener("click",()=>{f=0;start();});
pause.addEventListener("click",()=>{
 if(reduced||f===0||f===LAST)return;
 if(timer!==null){clear();label("Paused. Use Resume or the frame slider.");render();}
 else start();
});
reset.addEventListener("click",()=>{clear();f=0;label("The globe is still.");render();});
seek.addEventListener("input",()=>{
 clear();f=Math.max(0,Math.min(LAST,Math.round(Number(seek.value)||0)));
 label(f===0||f===LAST?"The globe is still.":"A single snow frame.");
 render();
});
function mode(enabled){
 clear();reduced=enabled;
 label(reduced?"Reduced motion: Shake shows one still frame.":"Motion enabled. Shake starts a six-second swirl.");
 render();
}
reduce.addEventListener("change",()=>mode(reduce.checked));
motion.addEventListener("change",e=>mode(e.matches));
document.addEventListener("visibilitychange",()=>{
 if(document.hidden&&timer!==null){clear();label("Paused while this page is hidden.");render();}
});
seek.max=String(LAST);render();label("The globe is still.");
})();
