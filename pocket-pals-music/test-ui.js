'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
let checks=0;function ck(a,b){assert.deepEqual(a,b);checks++;}
const els=(k,n)=>Array.from({length:n},(_,i)=>({dataset:{[k]:String(i)},active:false,attrs:{},setAttribute(key,v){this.attrs[key]=v},classList:{toggle(key,v){arrs[k][i].active=v}}}));
const arrs={pal:els('pal',4),cue:els('cue',8)};
const a={currentTime:0,ended:false,paused:true,listeners:{},addEventListener(k,v){this.listeners[k]=v}};
const pals={innerHTML:'',querySelectorAll:()=>arrs.pal},cues={innerHTML:'',listener:null,querySelectorAll:()=>arrs.cue,addEventListener(k,v){this.listener=v}},now={textContent:''};
const m={audio:a,pals,cues,now},ctx=vm.createContext({document:{getElementById:id=>m[id]}});
const html=fs.readFileSync(__dirname+'/listen.html','utf8');
for(let [,s] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(s,ctx);
const markers=Object.values(require('./timing.json').markers);
for(let i=0;i<8;i++){
 ck(markers[i].seconds,i*2);
 let before=a.paused;cues.listener({target:{closest:()=>arrs.cue[i]}});ck(a.currentTime,i*2);ck(a.paused,before);
 ck(arrs.cue.filter(e=>e.attrs['aria-pressed']==='true').map(e=>+e.dataset.cue),[i]);
 ck(arrs.pal.filter(e=>e.active).map(e=>+e.dataset.pal),i<4?[i]:[0,1,2,3]);
 a.paused=false;a.currentTime=i*2+1.999;a.listeners.timeupdate();ck(arrs.cue.filter(e=>e.attrs['aria-pressed']==='true').map(e=>+e.dataset.cue),[i]);
}
a.currentTime=16;a.ended=true;a.listeners.ended();ck(now.textContent,'0:16 · Home to E · Finished');ck(arrs.cue[7].attrs['aria-pressed'],'true');
a.currentTime=0;a.ended=false;a.paused=true;a.listeners.seeked();ck(now.textContent,'0:00 · Rillcap');ck(arrs.pal[0].active,true);
for(let i=0;i<=16000;i++){let v=vm.runInContext('frame('+(i/1000)+')',ctx);ck(v,Math.min(7,Math.floor(i/2000)));}
console.log({checks});
