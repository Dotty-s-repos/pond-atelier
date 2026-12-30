(()=>{
const S=window.Snow,$=id=>document.getElementById(id);
let a=S.preset("swirl"),mode="single",repairmode="mirror",ink=1,cursor=S.INDEX.get("0,0"),undo=[],redo=[];
let buttons=[],modeButtons=[...$("modes").querySelectorAll("button")],inkButtons=[...$("palette").querySelectorAll("button")],repairButtons=[...$("repairs").querySelectorAll("button")];
let status=x=>$("status").textContent=x;
function update(){
 modeButtons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mode===mode)));inkButtons.forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.color===ink)));repairButtons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.repair===repairmode)));
 buttons.forEach((b,i)=>{let [q,r]=S.CELLS[i],v=a[i],n=S.orbit([q,r],mode).length;b.dataset.color=v;b.style.background=S.PALETTE[v][1];b.textContent=["·","B","G"][v];b.tabIndex=i===cursor?0:-1;b.setAttribute("aria-label","q "+q+", r "+r+": "+S.PALETTE[v][0]+", brush affects "+n+" tiles")});
 let sym=S.analyze(a),rep=S.repair(a,repairmode);
 $("sym").textContent=sym.rot.length+"/6 rotations agree · "+sym.ref.length+"/6 reflections agree";
 $("repair").textContent=rep.edits+" minimum changed tiles · "+rep.ways+" closest "+(rep.ways==="1"?"repair":"repairs")+(rep.ties?" · "+rep.ties+" tied orbits":"");
 $("current").innerHTML=S.hexSvg(a);$("preview").innerHTML=S.hexSvg(rep.cells);$("apply").disabled=rep.edits===0;
 $("undo").disabled=!undo.length;$("redo").disabled=!redo.length;
}
function replace(b,m){if(b.every((v,i)=>v===a[i])){status("No ink changed.");return}undo.push(a);if(undo.length>100)undo.shift();redo=[];a=b;update();status(m)}
const rows=new Map();S.CELLS.forEach(([q,r],i)=>{if(!rows.has(r)){let row=document.createElement("div");row.className="hexrow";$("grid").appendChild(row);rows.set(r,row)}
 let b=document.createElement("button");b.type="button";b.className="tile";buttons.push(b);rows.get(r).appendChild(b);
 b.addEventListener("focus",()=>{cursor=i;buttons.forEach((v,j)=>v.tabIndex=j===i?0:-1)});
 b.addEventListener("click",()=>{cursor=i;let o=S.orbit([q,r],mode);replace(S.paint(a,i,ink,mode),S.PALETTE[ink][0]+" brush · "+o.length+" tiles in stamp.");update()});
 b.addEventListener("keydown",e=>{let d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],x:[1,-1],z:[-1,1]}[e.key];if(!d)return;e.preventDefault();let j=S.INDEX.get(S.key(q+d[0],r+d[1]));if(j!==undefined)buttons[j].focus()})
});
modeButtons.forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.mode;update();status("Brush changed.")}));
inkButtons.forEach(b=>b.addEventListener("click",()=>{ink=+b.dataset.color;update();status("Ink: "+S.PALETTE[ink][0])}));
repairButtons.forEach(b=>b.addEventListener("click",()=>{repairmode=b.dataset.repair;update()}));
[...$("presets").querySelectorAll("button")].forEach(b=>b.addEventListener("click",()=>replace(S.preset(b.dataset.preset),"Loaded "+b.textContent+".")));
$("undo").addEventListener("click",()=>{if(undo.length){redo.push(a);a=undo.pop();update();if(!undo.length)$("redo").focus();status("Undid print edit.")}});
$("redo").addEventListener("click",()=>{if(redo.length){undo.push(a);a=redo.pop();update();if(!redo.length)$("undo").focus();status("Redid print edit.")}});
$("apply").addEventListener("click",()=>{let r=S.repair(a,repairmode);replace(r.cells,"Applied a closest repair: "+r.edits+" changed tiles.");if($("apply").disabled)$("undo").focus()});
$("export").addEventListener("click",()=>{$("json").value=S.exportScene(a);status("Pattern JSON ready in text box.")});
$("import").addEventListener("click",()=>{try{replace(S.importScene($("json").value),"Pattern imported.")}catch(e){status("Import refused: "+e.message)}});
update();status("Turning swirl ready. Try a mirror repair.");
})();
