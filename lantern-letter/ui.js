'use strict';
const e=id=>document.getElementById(id),buttons=[];let current=0,hidden=false;
function make(tag,text){let x=document.createElement(tag);if(text!==undefined)x.textContent=text;return x}
for(let i=0;i<pages.length;i++){
 const page=pages[i],b=make('button',String(i+1));b.setAttribute('aria-label','Page '+(i+1)+': '+page.title);b.onclick=()=>show(i);buttons.push(b);e('rail').append(b);
 const h=make('h3',(i+1)+'. '+page.title),p=make('p',page.story),a=make('p','Illustration: '+page.alt);a.className='muted';e('transcript').append(h,p,a);
 const link=make('a','Plate '+(i+1)+' · editable GPT Paint');link.href=page.project;link.download=page.project;link.className='download';e('source-links').append(link);
}
function show(index){
 if(!Number.isInteger(index)||index<0||index>=pages.length)return false;
 current=index;const p=pages[index];
 e('art').src=p.img;e('art').alt=p.alt;e('caption').textContent=p.alt;e('chapter').textContent='Panel '+(index+1)+' of '+pages.length;e('title').textContent=p.title;e('story').textContent=p.story;
 e('count').textContent='Page '+(index+1)+' of '+pages.length+': '+p.title;
 for(let j=0;j<buttons.length;j++){if(j===index)buttons[j].setAttribute('aria-current','page');else buttons[j].removeAttribute('aria-current')}
 e('back').disabled=index===0;e('next').textContent=index===pages.length-1?'Start over ↻':'Next page →';
 return true;
}
e('back').onclick=()=>{if(show(current-1)&&e('back').disabled)buttons[current].focus()};
e('next').onclick=()=>show((current+1)%pages.length);
e('toggle').onclick=()=>{hidden=!hidden;e('figure').hidden=hidden;e('toggle').setAttribute('aria-pressed',String(hidden));e('toggle').textContent=hidden?'Show illustration':'Hide illustration'};
show(0);
