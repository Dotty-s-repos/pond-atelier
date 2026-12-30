'use strict';
const $=s=>document.getElementById(s);
const DATA=JSON.parse($('catalog').textContent);
const TYPES={'Games & puzzles':['games','🧩'],'Art & stories':['art','🎨'],'Music & audio':['audio','♫'],'Math & science':['science','∿'],'Tools & tiny AI':['tools','⚙'],'Comparisons':['comparisons','≠']};
const PICKS=['pond-arcade/lily-choir','pond-atelier/rainbell-courier','pond-scores/museum-cues','pond-atelier/mosskin-foundry','comparison-desk/postcard-bells','tiny-systems-lab/pybot2'];
const norm=s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'');
const pageSize=24;let category='',limit=pageSize,matches=[];
const el=(tag,cls,text)=>{let v=document.createElement(tag);if(cls)v.className=cls;if(text!==undefined)v.textContent=text;return v;};
const link=(href,cls,label)=>{let a=el('a',cls,label);a.href=href;return a};
const allCats=['',...Object.keys(TYPES)];
function formatMatches(i,format){
 if(!format)return true;
 if(format==='interactive')return ['Interactive demo','Game / puzzle'].includes(i.kind);
 if(format==='audio')return ['Audio player','Audio file'].includes(i.kind);
 if(format==='art')return ['Artwork','Illustrated story','Printable'].includes(i.kind)||i.category==='Art & stories';
 if(format==='source')return i.kind==='Source / notes';
 return false
}
function filter(data,state){
 let words=norm(state.query.trim()).split(/\s+/).filter(Boolean);
 return data.filter(i=>(!state.category||i.category===state.category)&&(!state.era||i.era===state.era)&&formatMatches(i,state.format)&&words.every(w=>norm([i.title,i.slug,i.category,i.description,i.kind].join(' ')).includes(w))).sort((a,b)=>{
  if(state.sort==='za')return b.title.localeCompare(a.title);
  if(state.sort==='recent'&&a.era!==b.era)return a.era==='Recent workshop'?-1:1;
  return a.title.localeCompare(b.title)
 })
}
function card(i){
 let c=el('article','card'),[style,icon]=TYPES[i.category],poster=link(i.url,'poster '+style,'');
 poster.setAttribute('aria-label',i.action+': '+i.title);
 let placeholder=el('span','icon',icon);placeholder.setAttribute('aria-hidden','true');
 if(i.preview){let im=el('img','');im.src=i.preview;im.alt='';im.loading='lazy';im.decoding='async';im.addEventListener('error',()=>{im.replaceWith(placeholder)},{once:true});poster.append(im)}else poster.append(placeholder);
 let body=el('div','cardbody');body.append(el('div','kind',i.category+' · '+i.kind),el('h3','',i.title),el('p','',i.description));
 let links=el('div','cardlinks');let go=link(i.url,'go',i.action+' →');go.setAttribute('aria-label',i.action+': '+i.title);links.append(go);
 if(i.source!==i.url){let src=link(i.source,'src','Source ↗');src.setAttribute('aria-label','Source: '+i.title);links.append(src)}
 body.append(links);c.append(poster,body);return c;
}
function state(){return {query:$('query').value,category,format:$('format').value,era:$('era').value,sort:$('sort').value}}
function render(){
 let s=state();matches=filter(DATA,s);let visible=matches.slice(0,limit);
 $('featured').hidden=!!(s.query.trim()||s.category||s.format||s.era||s.sort!=='recent');
 $('results').replaceChildren(...visible.map(card));$('empty').hidden=matches.length!==0;$('more').hidden=visible.length===matches.length;
 $('more').textContent='Show '+Math.min(pageSize,matches.length-visible.length)+' more';
 $('count').textContent=matches.length===0?'0 of '+DATA.length+' projects':'Showing '+visible.length+' of '+matches.length+' matching projects';
 $('random').disabled=matches.length===0;
 for(let btn of $('chips').children)btn.setAttribute('aria-pressed',String(btn.dataset.category===category))
}
function changed(){limit=pageSize;render()}
for(let k of allCats){let b=el('button','chip',k||'All collections');b.dataset.category=k;b.dataset.n=String(k?DATA.filter(i=>i.category===k).length:DATA.length);b.addEventListener('click',()=>{category=k;changed()});$('chips').append(b)}
$('total').textContent=DATA.length;$('previews').textContent=DATA.filter(x=>x.preview).length;
$('featurecards').append(...PICKS.map(id=>DATA.find(x=>x.id===id)).filter(Boolean).map(card));
$('query').addEventListener('input',changed);
for(let id of ['format','era','sort'])$(id).addEventListener('change',changed);
$('reset').addEventListener('click',()=>{$('query').value='';$('format').value='';$('era').value='';$('sort').value='recent';category='';changed();$('query').focus()});
$('more').addEventListener('click',()=>{limit+=pageSize;render();if($('more').hidden){const last=$('results').querySelector('article:last-child a.go');last?.focus()}});
$('random').addEventListener('click',()=>{if(!matches.length)return;const old=$('results').firstElementChild;const i=matches[Math.floor(Math.random()*matches.length)];$('results').prepend(card(i));if(old){for(let x of [...$('results').children].slice(1)){if(x.querySelector('a.go').href===i.url){x.remove();break}}}if($('results').children.length>limit)$('results').lastElementChild.remove();$('results').firstElementChild.querySelector('a.go').focus()});
render();
