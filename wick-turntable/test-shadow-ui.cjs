const a=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const html=fs.readFileSync('shadow.html','utf8'),scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(u=>u[1]);
for(const [i,name] of ['orbit.js','shadow.js','shadow-ui.js'].entries())a.equal(scripts[i],fs.readFileSync(name,'utf8'));
class E{constructor(){this.attrs={};this.events={};this.innerHTML='';this.textContent=''}setAttribute(k,v){this.attrs[k]=v}addEventListener(k,v){this.events[k]=v}click(){this.events.click()}}
const ids=Object.fromEntries(['status','card','phase','board','rowtext','clue','check','next','previous','reset','progress','ref0','ref1','ref2','ref3'].map(x=>[x,new E()])),buttons=Array.from({length:4},()=>new E());
const ctx=vm.createContext({document:{getElementById:id=>ids[id],querySelectorAll:()=>buttons}});scripts.forEach(s=>vm.runInContext(s,ctx));
function selected(){return buttons.map((b,i)=>b.attrs['aria-pressed']==='true'?i:-1).filter(i=>i>=0)}
const check=()=>ids.check.click();let rounds=0;
for(let i=0;i<4;i++){
 const card=ctx.Shadow.cards[i];a.equal(ids.card.textContent,'Card '+(i+1)+' / 4');
 a.ok(ids.phase.textContent.startsWith('1'));a.ok(ids.rowtext.textContent.includes('occupied columns'));
 a.ok(!ids.board.innerHTML.includes('square sample'));check();a.ok(ids.status.textContent.startsWith('Not quite'));
 // The wrong partial answer must neither reveal a clue nor advance.
 buttons[i].click();check();a.ok(ids.phase.textContent.startsWith('1'));a.ok(!ids.board.innerHTML.includes('square sample'));
 buttons[(i+2)%4].click();check();a.ok(ids.phase.textContent.startsWith('2'));a.deepEqual(selected(),[]);
 a.ok(ids.board.innerHTML.includes('square sample'));a.ok(ids.clue.textContent.includes('row '+(card.clue.row+1)+', column '+(card.clue.col+1)));
 buttons[(i+2)%4].click();check();a.ok(ids.phase.textContent.startsWith('2'));
 buttons[(i+2)%4].click();buttons[i].click();check();a.equal(ids.phase.textContent,'Solved · '+ctx.Shadow.directions[i]);a.equal(ids.progress.textContent,(i+1)+' / 4 cards solved');
 const before=ids.phase.textContent;buttons[(i+1)%4].click();a.equal(ids.phase.textContent,before);rounds++;
 ids.next.click();
}
a.equal(ids.progress.textContent,'4 / 4 cards solved');a.equal(ids.card.textContent,'Card 1 / 4');ids.previous.click();a.equal(ids.card.textContent,'Card 4 / 4');ids.reset.click();a.equal(ids.progress.textContent,'3 / 4 cards solved');a.ok(ids.phase.textContent.startsWith('1'));ids.next.click();a.ok(ids.phase.textContent.startsWith('Solved'));
for(let i=0;i<4;i++){a.ok(ids['ref'+i].innerHTML.includes('Read material coordinates'));a.ok(ids['ref'+i].innerHTML.includes('Row 1:'))}
a.ok(html.includes('role="status"'));a.ok(html.includes('aria-pressed="false"'));
console.log(rounds+' complete mock playthroughs, wrong guesses, both phases, revealed material coordinates, reset isolation and wraparound verified');
