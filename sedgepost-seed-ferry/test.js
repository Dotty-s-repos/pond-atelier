const fs=require('fs'),vm=require('vm'),assert=require('assert');const data=require('./levels.json');const m=require('./model.js');const fixtures=require('./fixtures.json');
let checks=0;function eq(a,b){assert.deepStrictEqual(a,b);checks++}
for(const [id,s,a,p] of fixtures.rows){eq(m.preview(data.find(l=>l.id===id),s,a),p)}
for(const [id,s,n] of fixtures.remain){eq(m.census(data.find(l=>l.id===id),s).min,n)}
for(const r of fixtures.stats){const l=data.find(l=>l.id===r.id),z=m.census(l);eq(z.min,r.min);eq(z.ways,r.ways);eq(z.path,r.route);eq(z.states,r.states);eq(z.actions,r.actions)}
class E{constructor(tag='div'){this.tagName=tag.toUpperCase();this.attrs={};this.children=[];this.h={};this.style={};this.disabled=false;this.textContent=''}append(...ch){this.children.push(...ch)}replaceChildren(){this.children=[]}addEventListener(k,f){this.h[k]=f}setAttribute(k,v){this.attrs[k]=v}click(){if(!this.disabled)this.h.click?.({target:this})}}
const doc=new E(),nodes=new Map();doc.getElementById=k=>{if(!nodes.has(k))nodes.set(k,new E(k==='board'?'div':'button'));return nodes.get(k)};doc.createElement=k=>new E(k);
const ctx=vm.createContext({document:doc,console}),html=fs.readFileSync(__dirname+'/play.html','utf8');vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],ctx);
const $=doc.getElementById;function boardboat(){return $('board').children.findIndex(e=>e.className.split(' ').includes('boat'))}
let count=0;
function uiCheck(l,s,turns){
 eq(boardboat(),s.p);eq($('turns').textContent,turns+(turns===1?' stroke':' strokes'));eq($('cargo').textContent,m.finish(l,s)?'Seed delivered':s.c?'Seed aboard':'Find the seed');eq($('tide').textContent,s.t?'Ebb · reversed':'Flood · printed direction');
 for(let i=0;i<m.moves.length;i++){let b=$('actions').children[i],p=m.preview(l,s,m.moves[i]);eq(b.disabled,!p);if(!p)continue;assert(b.children[1].textContent.includes('R'+(Math.floor(p.mid/l.grid[0].length)+1)+' C'+(p.mid%l.grid[0].length+1)));checks++}
}
for(let i=0;i<data.length;i++){const l=data[i],f=fixtures.stats[i];$('rooms').children[i].click();let s=m.start(l);uiCheck(l,s,0);$('check').click();eq($('checkResult').textContent,f.min+' more strokes at minimum; a route still exists.');
 let history=[s];for(let j=0;j<f.route.length;j++){let a=f.route[j],idx=m.moves.indexOf(a),r=m.preview(l,s,a);
 const btn=$('actions').children[idx];if(j%3===0){let prevented=false;const keys={N:'ArrowUp',E:'ArrowRight',S:'ArrowDown',W:'ArrowLeft',Wait:' '};doc.h.keydown({key:keys[a],target:{tagName:'BODY'},preventDefault(){prevented=true}});eq(prevented,true)}else btn.click();
 s=r.after;history.push(s);uiCheck(l,s,j+1);eq(s.p,f.stages[j].end);eq(s.t,f.stages[j].t);eq(s.c,f.stages[j].c);count++;
 }
 eq($('message').textContent.includes('Delivered safely!'),true);
 for(let j=f.route.length-1;j>=0;j--){$('undo').click();uiCheck(l,history[j],j);count++}
 eq($('undo').disabled,true);
 // blocked chosen move cannot shift tide; space on focused action does not double-fire.
 const blocked=$('actions').children.find(b=>b.disabled);if(blocked){blocked.click();uiCheck(l,history[0],0)}
 let py=false;doc.h.keydown({key:' ',target:{tagName:'BUTTON'},preventDefault(){py=true}});eq(py,false);uiCheck(l,history[0],0);
 // Leave one stroke in this room, check separate room retention on final switch.
 $('actions').children[m.moves.indexOf(f.route[0])].click();uiCheck(l,history[1],1);
}
$('rooms').children[0].click();eq($('turns').textContent,'1 stroke');$('reset').click();eq($('turns').textContent,'0 strokes');$('rooms').children[1].click();eq($('turns').textContent,'1 stroke');$('reset').click();eq($('turns').textContent,'0 strokes');
console.log(checks,'independent model and actual-inline DOM mock checks;',count,'route strokes/undos');
