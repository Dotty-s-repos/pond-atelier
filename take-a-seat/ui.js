const $=id=>document.getElementById(id);
const el=(tag,t,cls)=>{let n=document.createElement(tag);if(t!==undefined)n.textContent=t;if(cls)n.className=cls;return n};
let active=null,visual=false;
const panels=PAGES.map((p,i)=>{
 let a=el('article'),img=el('img');img.src=p.img;img.alt=p.alt;img.width=600;img.height=360;a.appendChild(img);
 let copy=el('div',undefined,'copy');a.appendChild(copy);copy.appendChild(el('p','PANEL '+(i+1),'num'));let title=el('h2',p.title);title.id='panel-'+(i+1);a.setAttribute('aria-labelledby',title.id);copy.appendChild(title);copy.appendChild(el('p',p.story,'story'));copy.appendChild(el('p',p.dialogue,'dialogue'));
 let d=el('details');d.appendChild(el('summary','Illustration description'));d.appendChild(el('p',p.alt,'desc'));copy.appendChild(d);
 let link=el('a','Editable art');link.setAttribute('href',p.project);copy.appendChild(link);$('comic').appendChild(a);return a;
});
const jumps=PAGES.map((p,i)=>{let b=el('button',String(i+1));b.setAttribute('aria-label','Panel '+(i+1)+': '+p.title);b.onclick=()=>show(i);$('jumps').appendChild(b);return b});
function show(i){active=i;$('comic').className='comic'+(i===null?'':' single');$('all').setAttribute('aria-pressed',String(i===null));jumps.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));panels.forEach((a,j)=>a.hidden=i!==null&&i!==j);$('status').textContent=i===null?'All four panels.':'Panel '+(i+1)+' of '+PAGES.length+(visual?'.':': '+PAGES[i].title)}
$('visual').onclick=()=>{visual=!visual;$('visual').setAttribute('aria-pressed',String(visual));$('visual').textContent=visual?'Show captions':'Pictures only';panels.forEach((a,i)=>{a.children[1].hidden=visual;if(visual){a.removeAttribute('aria-labelledby');a.setAttribute('aria-label','Panel '+(i+1))}else{a.removeAttribute('aria-label');a.setAttribute('aria-labelledby','panel-'+(i+1))}});show(active)};
$('all').onclick=()=>show(null);$('prev').onclick=()=>show(active===null?PAGES.length-1:(active+PAGES.length-1)%PAGES.length);$('next').onclick=()=>show(active===null?0:(active+1)%PAGES.length);
document.addEventListener('keydown',e=>{if(e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||!['ArrowLeft','ArrowRight'].includes(e.key)||!$('controls').contains(document.activeElement))return;e.preventDefault();(e.key==='ArrowLeft'?$('prev'):$('next')).click()});
show(null)
