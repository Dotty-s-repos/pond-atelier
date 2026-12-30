"use strict";
(()=>{
const $=id=>document.getElementById(id),M=PondType;
const original=M.readFont($("font-data").textContent);
let font=M.readFont(original),past=[],future=[],active=0,current=null,lastSvg="",lastAscii="";
const MAX_HISTORY=64, label=k=>k===" "?"Space":k;
const selected=()=> M.keys[$("glyph").selectedIndex];
function announce(t){$("notice").textContent=t;}
function commit(next,what){
 const checked=M.readFont(next);
 if(M.serialize(checked)===M.serialize(font)){announce("No change.");return false}
 past.push(font);if(past.length>MAX_HISTORY)past.shift();font=checked;future=[];redraw();announce(what);return true;
}
for(const k of M.keys){const o=document.createElement("option");o.value=k;o.textContent=label(k);$("glyph").appendChild(o)}
const cells=[];
for(let i=0;i<35;i++){
 const b=document.createElement("button"),x=i%5,y=Math.floor(i/5);b.type="button";b.className="cell";b.id="cell-"+i;
 b.setAttribute("aria-label","Row "+(y+1)+", column "+(x+1));b.setAttribute("aria-pressed","false");
 b.addEventListener("focus",()=>activate(i));b.addEventListener("click",()=>{activate(i);commit(M.setPixel(font,selected(),x,y,font.glyphs[selected()][y][x]==="0"),"Letter "+label(selected())+" edited.");});
 b.addEventListener("keydown",e=>{let j=i;switch(e.key){case "ArrowRight":j=Math.min(i+1,y*5+4);break;case "ArrowLeft":j=Math.max(i-1,y*5);break;case "ArrowDown":j=Math.min(i+5,30+x);break;case "ArrowUp":j=Math.max(i-5,x);break;case "Home":j=y*5;break;case "End":j=y*5+4;break;default:return}e.preventDefault();activate(j);cells[j].focus();});
 cells.push(b);$("grid").appendChild(b);
}
function activate(i){active=i;for(let j=0;j<cells.length;j++)cells[j].tabIndex=j===i?0:-1}
function redraw(){
 const k=selected(),g=font.glyphs[k];let n=0;for(let i=0;i<35;i++){const ink=g[Math.floor(i/5)][i%5]==="1";if(ink)n++;cells[i].setAttribute("aria-pressed",String(ink))}
 $("glyph-info").textContent=label(k)+" · "+n+" of 35 ink squares";
 $("undo").disabled=!past.length;$("redo").disabled=!future.length;
 $("history").textContent=past.length+" undo · "+future.length+" redo";
 layout();
}
function layout(){
 const t=$("text").value,g=Number($("gap").value),l=Number($("linegap").value),s=Number($("scale").value),a=$("align").value;
 for(let id of ["gap","linegap","scale"])$(id+"-value").textContent=$(id).value;
 $("preview-box").className="preview"+($("actual-size").checked?"":" fit");
 try{
  current=M.layout(font,t,g,l,a);
  lastSvg=M.svg(current,s,$("ink").value,$("paper").value);lastAscii=M.ascii(current);
  $("preview").src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(lastSvg);
  $("preview").alt="Bitmap lettering proof: "+t;
  $("preview").hidden=false;$("ascii").textContent=lastAscii;
  $("stats").textContent=current.width+" × "+current.height+" cells · "+current.width*s+" × "+current.height*s+" SVG pixels · "+current.replacements+" replacement"+(current.replacements===1?"":"s");
  $("layout-error").textContent="";$("save-svg").disabled=false;$("save-text").disabled=false;
 }catch(e){current=null;lastSvg="";lastAscii="";$("preview").removeAttribute("src");$("preview").alt="";$("preview").hidden=true;$("ascii").textContent="";$("stats").textContent="";$("layout-error").textContent=e.message;$("save-svg").disabled=true;$("save-text").disabled=true;}
}
$("glyph").addEventListener("change",redraw);activate(0);
$("reset-glyph").addEventListener("click",()=>{let f=M.readFont(font),k=selected();f.glyphs[k]=original.glyphs[k].slice();commit(f,"Reset "+label(k)+".")});
$("clear-glyph").addEventListener("click",()=>{let f=M.readFont(font),k=selected();f.glyphs[k]=Array(7).fill("00000");commit(f,"Cleared "+label(k)+".")});
$("undo").addEventListener("click",()=>{if(!past.length)return;future.push(font);font=past.pop();redraw();announce("Undid a font edit.")});
$("redo").addEventListener("click",()=>{if(!future.length)return;past.push(font);font=future.pop();redraw();announce("Redid a font edit.")});
for(const id of ["text","gap","linegap","scale","ink","paper"])$(id).addEventListener("input",layout);
for(const id of ["align","actual-size"])$(id).addEventListener("change",layout);
const samples={"sample-post":"POND POST\nOPEN 7-9","sample-frog":"FROG!\nROOM 02","sample-alphabet":"ABCDEFGHIJKLM\nNOPQRSTUVWXYZ\n0123456789\n?!.,-:/+"};
for(const [id,t] of Object.entries(samples))$(id).addEventListener("click",()=>{$("text").value=t;layout()});
function importText(t){try{if(t.length>32000)throw Error("Font JSON is too large.");const f=M.readFont(t);commit(f,"Imported alphabet.");$("import-error").textContent="";return true}catch(e){$("import-error").textContent="Could not import: "+e.message;return false}}
$("import").addEventListener("click",()=>importText($("font-import").value));
$("font-file").addEventListener("change",async()=>{const f=$("font-file").files[0];if(!f)return;try{if(f.size>32000)throw Error("Font file is too large.");importText(await f.text())}catch(e){$("import-error").textContent="Could not read: "+e.message}finally{$("font-file").value=""}});
function download(name,type,content){
 const url=URL.createObjectURL(new Blob([content],{type})),a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);announce("Prepared "+name+".");
}
$("font-save").addEventListener("click",()=>download("pond-font.json","application/json",M.serialize(font)));
$("save-svg").addEventListener("click",()=>{if(current)download("pond-sign.svg","image/svg+xml",lastSvg)});
$("save-text").addEventListener("click",()=>{if(current)download("pond-sign.txt","text/plain;charset=utf-8",lastAscii)});
redraw();
})();
