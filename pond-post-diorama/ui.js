(function(){
const P=window.Pond,$=id=>document.getElementById(id);
let a=P.cottage(),z=0,k=0,mat=9,light="day",cursor=0,undo=[],redo=[];
function msg(v){$("status").textContent=v}
function updateView(){let n=P.stats(a),labels=["Southeast","Northeast","Northwest","Southwest"];$("view").innerHTML=P.svg(a,k,light);$("viewText").textContent=labels[k]+" view · "+(light==="day"?"daylight":"dusk");$("counts").textContent=(P.S-n[0])+" blocks · "+n.slice(1).map((v,i)=>v?P.MATERIALS[i+1][0]+" "+v:null).filter(Boolean).join(" · ");$("light").setAttribute("aria-pressed",String(light==="dusk"));}
function update(){
 $("level").textContent="Layer "+(z+1)+" of "+P.H;$("down").disabled=z===0;$("up").disabled=z===P.H-1;$("undo").disabled=!undo.length;$("redo").disabled=!redo.length;
 buttons.forEach((b,i)=>{let x=i%P.N,y=Math.floor(i/P.N),m=P.get(a,x,y,z),[name,color]=P.MATERIALS[m];b.dataset.m=m;b.style.background=m===0?"":color;b.textContent=m?["","G","W","P","Wd","R","L","S","Lf","F"][m]:"·";b.setAttribute("aria-label","Row "+(y+1)+", column "+(x+1)+", layer "+(z+1)+": "+name);b.tabIndex=i===cursor?0:-1;});
 palette.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===mat)));updateView();
}
function replace(b,notice){if(b.every((v,i)=>v===a[i])){msg("No tiles changed.");return false}undo.push(a);if(undo.length>100)undo.shift();redo=[];a=b;update();msg(notice);return true}
function paint(i){cursor=i;let x=i%P.N,y=Math.floor(i/P.N),m=mat;replace(P.set(a,x,y,z,m),"Row "+(y+1)+", column "+(x+1)+": "+P.MATERIALS[m][0]);update();}
const palette=P.MATERIALS.map(([name,color],m)=>{let b=document.createElement("button");b.type="button";let s=document.createElement("span");s.className="swatch";s.style.background=color;s.setAttribute("aria-hidden","true");b.appendChild(s);b.appendChild(document.createTextNode(name));b.addEventListener("click",()=>{mat=m;update();msg("Brush: "+name)});$("palette").appendChild(b);return b});
const buttons=Array.from({length:P.N*P.N},(_,i)=>{let b=document.createElement("button");b.type="button";b.className="cell";b.addEventListener("focus",()=>{cursor=i;buttons.forEach((q,j)=>q.tabIndex=j===i?0:-1)});b.addEventListener("click",()=>paint(i));b.addEventListener("keydown",e=>{let x=i%P.N,y=Math.floor(i/P.N);if(e.key==="ArrowLeft")x--;else if(e.key==="ArrowRight")x++;else if(e.key==="ArrowUp")y--;else if(e.key==="ArrowDown")y++;else return;e.preventDefault();x=Math.max(0,Math.min(P.N-1,x));y=Math.max(0,Math.min(P.N-1,y));buttons[x+y*P.N].focus()});$("grid").appendChild(b);return b});
$("down").addEventListener("click",()=>{if(z>0){z--;update();if(z===0)$("up").focus();msg("Layer "+(z+1))}});
$("up").addEventListener("click",()=>{if(z<P.H-1){z++;update();if(z===P.H-1)$("down").focus();msg("Layer "+(z+1))}});
$("left").addEventListener("click",()=>{k=(k+3)%4;updateView()});
$("right").addEventListener("click",()=>{k=(k+1)%4;updateView()});
$("light").addEventListener("click",()=>{light=light==="day"?"dusk":"day";updateView()});
$("undo").addEventListener("click",()=>{if(undo.length){redo.push(a);a=undo.pop();update();if(!undo.length)$("redo").focus();msg("Undid tile change.")}});
$("redo").addEventListener("click",()=>{if(redo.length){undo.push(a);a=redo.pop();update();if(!redo.length)$("undo").focus();msg("Redid tile change.")}});
$("original").addEventListener("click",()=>replace(P.cottage(),"Restored postcard scene."));
$("empty").addEventListener("click",()=>replace(P.blank(),"Blank scene. Undo restores your previous tiles."));
$("export").addEventListener("click",()=>{$("json").value=P.exportScene(a);msg("Scene JSON ready in the text box.")});
$("import").addEventListener("click",()=>{try{let b=P.importScene($("json").value);replace(b,"Imported scene.")}catch(e){msg("Import refused: "+e.message)}});
update();msg("Ready. Frog green brush is selected.");
})();
