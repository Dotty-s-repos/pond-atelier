'use strict';
(()=>{
const m=Mosskin, by=id=>document.getElementById(id), make=(tag,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e};
const parents={a:m.decode('001002'),b:m.decode('322125')}, selects={a:[],b:[]};
let child=null,shelf=[];
function draw(canvas,g,description){
 const s=m.render(g),ctx=canvas.getContext('2d'),image=ctx.createImageData(32,32),palette=s.palette.map((c,i)=>i?[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16),255]:[0,0,0,0]);
 s.pixels.forEach((c,i)=>image.data.set(palette[c],i*4));ctx.putImageData(image,0,0);
 canvas.setAttribute('aria-label',description+': '+m.traits(g).map(t=>t.name).join(', ')+', code '+m.encode(g));
}
function parentTitle(k){return k==='a'?'Parent A':'Parent B'}
function markStale(){
 if(!child)return;
 let seed=readSeed(false),changed=m.encode(parents.a)!==child.a||m.encode(parents.b)!==child.b||seed!==child.seed||by('mutate').checked!==child.mutate;
 by('stale').textContent=changed?'Inputs changed. This is the previous hatchling; hatch again for the current inputs.':'';
}
function updateParent(k,status=''){
 let g=parents[k];selects[k].forEach((e,i)=>e.value=String(g[i]));by(k+'-current').textContent=m.encode(g);by(k+'-code').value=m.encode(g);draw(by(k+'-preview'),g,parentTitle(k));by(k+'-status').textContent=status;markStale();
}
function applyParent(k){
 try{parents[k]=m.decode(by(k+'-code').value.trim());updateParent(k,'Code applied.')}catch{by(k+'-status').textContent='Invalid code. Six digits; allowed ranges 0–3, 0–3, 0–2, 0–3, 0–2, 0–5.'}
}
function download(g){
 const code=m.encode(g),url=URL.createObjectURL(new Blob([m.svg(g,8)],{type:'image/svg+xml'})),a=make('a');
 a.href=url;a.download='mosskin-'+code+'.svg';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
for(const k of ['a','b']){
 m.GENES.forEach((gene,i)=>{let box=make('div');box.className='trait';let id=k+'-gene-'+i,label=make('label',gene.name[0].toUpperCase()+gene.name.slice(1));label.htmlFor=id;let select=make('select');select.id=id;gene.values.forEach((v,j)=>{let opt=make('option',v);opt.value=String(j);select.append(opt)});select.addEventListener('change',()=>{let g=[...parents[k]];g[i]=Number(select.value);parents[k]=g;updateParent(k,'Trait updated.')});box.append(label,select);by(k+'-traits').append(box);selects[k].push(select)});
 by(k+'-import').addEventListener('click',()=>applyParent(k));
 by(k+'-code').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();applyParent(k)}});
 by(k+'-download').addEventListener('click',()=>download(parents[k]));updateParent(k);
}
function readSeed(report=true){let s=by('seed').value.trim();if(!/^\d+$/.test(s)||Number(s)>0xffffffff){if(report)by('hatch-status').textContent='Use a whole decimal seed from 0 to 4294967295.';return null}return Number(s)}
function hatch(next=false){
 let seed=readSeed();if(seed===null){by('seed').focus();return}
 if(next){seed=(seed+1)>>>0;by('seed').value=String(seed)}
 const mutate=by('mutate').checked,a=m.encode(parents.a),b=m.encode(parents.b),result=m.breed(parents.a,parents.b,seed,mutate);
 child={a,b,seed,mutate,...result};showChild();by('hatch-status').textContent='Hatched '+m.encode(child.genome)+' from seed '+seed+'.';
}
function showChild(){
 const g=child.genome,code=m.encode(g);draw(by('child-preview'),g,'Hatchling');by('child-code').textContent=code;by('receipt-head').textContent='A '+child.a+' × B '+child.b+' · seed '+child.seed+(child.mutate?' · one mutation':' · no mutation');by('receipt').replaceChildren();
 m.GENES.forEach((gene,i)=>{const changed=child.mutation?.index===i,li=make('li');if(changed)li.className='changed';li.textContent=gene.name+': '+gene.values[g[i]]+' · from '+(child.sources[i]?'B':'A')+(changed?' ('+gene.values[child.inherited[i]]+' → '+gene.values[g[i]]+')':'');by('receipt').append(li)});markStale();updateSave();
}
function key(c){return [c.a,c.b,c.seed,c.mutate].join('/')}
function updateSave(){by('save').disabled=shelf.length>=12||shelf.some(c=>key(c)===key(child));by('save').textContent=shelf.some(c=>key(c)===key(child))?'Specimen kept':shelf.length>=12?'Shelf full':'Keep specimen'}
function setParent(k,g){parents[k]=[...g];updateParent(k,'Specimen loaded.')}
function save(){
 if(shelf.length>=12||shelf.some(c=>key(c)===key(child)))return;
 shelf.push(child);by('shelf-status').textContent='Kept specimen '+m.encode(child.genome)+'.';renderShelf();
}
function renderShelf(){
 by('shelf').replaceChildren();by('shelf-count').textContent=shelf.length+'/12';
 for(const c of shelf){let card=make('article');card.className='shelf-item';let canvas=make('canvas');canvas.width=canvas.height=32;canvas.setAttribute('role','img');draw(canvas,c.genome,'Saved specimen');let code=make('h3',m.encode(c.genome));let info=make('p','A '+c.a+' × B '+c.b+' · '+c.seed+(c.mutate?' · mutated':''));info.className='sub';let actions=make('div');actions.className='line';for(const [label,action] of [['Use as A',()=>setParent('a',c.genome)],['Use as B',()=>setParent('b',c.genome)],['SVG',()=>download(c.genome)],['Remove',()=>{shelf=shelf.filter(x=>x!==c);by('shelf-status').textContent='Removed '+m.encode(c.genome)+'.';renderShelf();by('save').focus()}]]){let button=make('button',label);button.type='button';button.addEventListener('click',action);actions.append(button)}card.append(canvas,code,info,actions);by('shelf').append(card)}
 if(!shelf.length)by('shelf').append(make('p','No specimens kept yet.'));
 updateSave();
}
by('hatch').addEventListener('click',()=>hatch());by('next').addEventListener('click',()=>hatch(true));by('seed').addEventListener('input',markStale);by('mutate').addEventListener('change',markStale);
by('seed').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();hatch()}});
by('as-a').addEventListener('click',()=>setParent('a',child.genome));by('as-b').addEventListener('click',()=>setParent('b',child.genome));
by('save').addEventListener('click',save);by('child-download').addEventListener('click',()=>download(child.genome));
hatch();renderShelf();
})();
