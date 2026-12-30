'use strict';
const $=id=>document.getElementById(id), root=document.documentElement;
const ids=['cover',...BOOK.movements.flatMap(m=>[m.id,...m.paragraphs.map(p=>p.id)]),'end'];
const keys={settings:'cup-reader.settings.v1',place:'cup-reader.place.v1'};
const themes=['paper','sepia','night'], editions=['short','long'];
const read=(key)=>{try{return JSON.parse(localStorage.getItem(key));}catch{return null;}};
const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true;}catch{return false;}};
let s=read(keys.settings)||{};
s={theme:themes.includes(s.theme)?s.theme:'sepia',edition:editions.includes(s.edition)?s.edition:'short',size:Number.isInteger(s.size)&&s.size>=15&&s.size<=29&&s.size%2===1?s.size:19};
let bookmark=read(keys.place);if(!Anchor.valid(bookmark,ids)) bookmark=null;
let parts=[];
function line(){const h=$('toolbar').getBoundingClientRect().bottom; root.style.setProperty('--toolbar-height',h+'px');return h+16;}
function geometry(){return parts.map(el=>{let r=el.getBoundingClientRect();return {id:el.id,top:r.top,bottom:r.bottom};});}
function here(){return Anchor.capture(geometry(),line(),window.scrollY);}
function go(b){const l=line();window.scrollTo(0,Anchor.destination(b,geometry(),l,window.scrollY,Math.max(0,root.scrollHeight-window.innerHeight)));syncLink();}
function label(id){if(id==='top'||id==='cover')return 'cover';if(id==='end')return 'end note';if(id.startsWith('p'))return 'paragraph '+Number(id.slice(1));return BOOK.movements.find(m=>m.id===id)?.title||id;}
function renderStory(){
 const article=$('story');parts=[];article.replaceChildren();parts.push($('cover'));
 for(const m of BOOK.movements){
   const h=document.createElement('h2');h.id=m.id;h.textContent=m.title;article.append(h);parts.push(h);
   for(const p of m.paragraphs){const e=document.createElement('p');e.id=p.id;e.textContent=p[s.edition];article.append(e);parts.push(e);}
 }
 parts.push($('end'));
}
function apply(){root.dataset.theme=s.theme;root.style.setProperty('--size',s.size+'px');$('edition').value=s.edition;$('theme').value=s.theme;$('size').textContent=s.size;$('smaller').disabled=s.size===15;$('larger').disabled=s.size===29;}
function syncLink(){const b=here();$('link').href='#'+(b.id==='top'?'top':b.id);$('link').setAttribute('aria-label','Link to '+label(b.id));$('resume').disabled=!bookmark;}
function change(patch){
 const b=here();const redraw=patch.edition&&patch.edition!==s.edition;
 Object.assign(s,patch);apply();if(redraw) renderStory();
 const persisted=write(keys.settings,s);go(b);
 $('status').textContent='Kept '+label(b.id)+(b.id==='top'?'':', '+Math.round(b.fraction*100)+'% down')+(persisted?'.':' · settings not saved.');
}
for(const m of BOOK.movements){const a=document.createElement('a');a.href='#'+m.id;a.textContent=m.title;$('nav').append(a);}
$('edition').addEventListener('change',()=>change({edition:$('edition').value}));
$('theme').addEventListener('change',()=>change({theme:$('theme').value}));
$('smaller').addEventListener('click',()=>change({size:Math.max(15,s.size-2)}));
$('larger').addEventListener('click',()=>change({size:Math.min(29,s.size+2)}));
$('save').addEventListener('click',()=>{bookmark=here();const stored=write(keys.place,bookmark);syncLink();$('status').textContent=(stored?'Saved ':'Kept until reload: ')+label(bookmark.id)+', '+Math.round(bookmark.fraction*100)+'% down.';});
$('resume').addEventListener('click',()=>{if(bookmark){go(bookmark);$('status').textContent='Resumed '+label(bookmark.id)+'.';}});
function hashJump(){let id=location.hash.slice(1);if(id==='top'||ids.includes(id)){go({id,fraction:0});return true;}return false;}
window.addEventListener('hashchange',hashJump);
window.addEventListener('scroll',syncLink,{passive:true});
window.addEventListener('resize',syncLink);
apply();renderStory();line();hashJump();syncLink();
