'use strict';
(()=>{
const $=id=>document.getElementById(id);let silhouette=false;
function card(s){return DATA.cards.find(c=>c.form===$('form'+s).value&&c.palette===$('palette'+s).value)}
function draw(){let a=card('A'),b=card('B');for(let [s,c] of [['A',a],['B',b]]){$('image'+s).src=silhouette?DATA.masks[c.form]:c.src;$('image'+s).alt=(silhouette?'Silhouette: ':'')+c.alt+' Palette '+c.palette+'.';$('title'+s).textContent=c.title;$('story'+s).textContent=c.story}
 let d=DATA.diff[a.form+'-'+b.form];$('diff').src=d.src;$('diff').alt='Overlay: '+d.onlyA+' pixels only in A, '+d.onlyB+' only in B, '+d.shared+' shared.';
 $('onlyA').textContent=String(d.onlyA);$('onlyB').textContent=String(d.onlyB);$('shared').textContent=String(d.shared);
 $('result').textContent=d.onlyA+d.onlyB===0?'Exactly the same silhouette. Changing ink does not change shape.':'Different anatomy: '+(d.onlyA+d.onlyB).toLocaleString('en-US')+' occupied pixels differ.';
 $('color').setAttribute('aria-pressed',String(!silhouette));$('silhouette').setAttribute('aria-pressed',String(silhouette))}
function set(a,b,c,d){$('formA').value=a;$('paletteA').value=b;$('formB').value=c;$('paletteB').value=d;draw()}
for(let id of ['formA','paletteA','formB','paletteB'])$(id).addEventListener('change',draw);
$('color').addEventListener('click',()=>{silhouette=false;draw()});$('silhouette').addEventListener('click',()=>{silhouette=true;draw()});
$('swap').addEventListener('click',()=>{let a=card('A'),b=card('B');set(b.form,b.palette,a.form,a.palette)});
$('same').addEventListener('click',()=>{let a=card('A');set(a.form,a.palette,a.form,a.palette==='moss'?'violet':'moss')});
$('different').addEventListener('click',()=>{let a=card('A'),forms=['awning','ferry','beacon'];set(a.form,a.palette,forms[(forms.indexOf(a.form)+1)%3],a.palette)});
set('awning','moss','awning','violet')
})();
