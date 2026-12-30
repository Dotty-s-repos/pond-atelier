'use strict';
const $=id=>document.getElementById(id);
let mode='stroke',time=0,playing=false,started=null,request=0;
const poses=DATA.poses,total=DATA.total,wrap=t=>((t%total)+total)%total;
function start(i,m=mode){return poses.slice(0,i).reduce((a,p)=>a+p[m],0)}
function at(t,m=mode){t=wrap(t);let a=0;for(let i=0;i<poses.length;i++){a+=poses[i][m];if(t<a)return i}return poses.length-1}
const items=[],ticks=[];
for(let i=0;i<poses.length;i++){
 const p=poses[i],b=document.createElement('button'),img=document.createElement('img'),s=document.createElement('span');
 img.src=p.src;img.alt='';s.textContent=p.name;b.append(img,s);b.setAttribute('aria-label','Go to '+p.name);b.addEventListener('click',()=>jump(i));$('strip').append(b);items.push(b);
 const k=document.createElement('button');k.textContent=i+1;k.addEventListener('click',()=>jump(i));$('track').append(k);ticks.push(k)
}
function render(announce=false){
 const i=at(time),p=poses[i],stage=$('stage');
 if(stage.getAttribute('data-pose')!==String(i)){stage.src=p.src;stage.setAttribute('data-pose',String(i));stage.alt='A green seed-shaped ferry creature above a dark reed channel, '+p.name.toLowerCase()+' pose. Rear fan angle '+p.angle+' degrees; '+(p.wake?'ripples trailing the fan.':'no paddle wake.')}
 $('caption').textContent=(i+1)+' / 8 · '+p.name;
 $('clock').textContent=Math.floor(time)+' / '+total+' ms';$('time').value=Math.floor(time);
 $('time').setAttribute('aria-valuetext',Math.floor(time)+' milliseconds, '+p.name);
 $('detail').textContent=p.name+' · '+p[mode]+' ms · fan '+p.angle+'° · body offset '+p.offset.join(', ')+' px';
 $('play').textContent=playing?'Pause loop':'Play loop';
 for(let m of ['even','stroke'])$(m).setAttribute('aria-pressed',String(mode===m));
 items.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
 ticks.forEach((b,n)=>{b.style.flexGrow=poses[n][mode];b.setAttribute('aria-label',poses[n].name+', '+poses[n][mode]+' milliseconds');b.setAttribute('aria-pressed',String(i===n))});
 if(announce)$('announcement').textContent=p.name+', '+p[mode]+' ms in '+(mode==='even'?'even':'power stroke')+' timing.';
}
function frame(now){if(!playing)return;if(started===null)started=now;else{time=wrap(time+now-started);started=now}render();request=requestAnimationFrame(frame)}
function pause(){if(playing)cancelAnimationFrame(request);playing=false;started=null}
function play(){if(playing){pause();render(true)}else{playing=true;started=null;render();request=requestAnimationFrame(frame)}}
function jump(i){pause();time=start((i+poses.length)%poses.length);render(true)}
function choose(m){if(mode===m)return;mode=m;render(true)}
$('play').addEventListener('click',play);$('prev').addEventListener('click',()=>jump(at(time)-1));$('next').addEventListener('click',()=>jump(at(time)+1));$('reset').addEventListener('click',()=>jump(0));
$('even').addEventListener('click',()=>choose('even'));$('stroke').addEventListener('click',()=>choose('stroke'));
$('time').addEventListener('input',()=>{pause();time=wrap(Number($('time').value));render(true)});
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();render()}});
render();
if(typeof module==='object')module.exports={at,start,wrap};
