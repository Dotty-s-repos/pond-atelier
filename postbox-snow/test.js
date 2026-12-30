const assert=require('assert'),fs=require('fs'),vm=require('vm');const d=require('./cels.json'),{poseAt,startAt}=require('./timeline');
let expanded=d.cels.flatMap((c,i)=>Array(c.duration).fill(i));for(let t=-1;t<=d.duration+1;t++)assert.equal(poseAt(d,t),expanded[Math.min(d.duration-1,Math.max(0,t))]);for(let i=0;i<12;i++)assert.equal(startAt(d,i),expanded.indexOf(i));
let events={},elements={},ticks=new Map(),next=0,now=0,document={hidden:false,getElementById:id=>elements[id]??=( {value:0,disabled:false,addEventListener:(name,fn)=>events[id+name]=fn}),addEventListener:(n,fn)=>events[n]=fn};
const script=fs.readFileSync(__dirname+'/watch.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
vm.runInNewContext(script,{document,performance:{now:()=>now},requestAnimationFrame:f=>{ticks.set(++next,f);return next},cancelAnimationFrame:id=>ticks.delete(id)});
const get=id=>elements[id],click=id=>events[id+'click'](),step=t=>{now=t;const q=[...ticks.values()];ticks.clear();q.forEach(f=>f(t))};
assert.equal(get('seek').value,0);
for(let i=0;i<12;i++){get('seek').value=i;events.seekinput();assert.equal(get('seek').value,i);assert.equal(get('caption').textContent,d.cels[i].caption);assert.equal(get('prev').disabled,i===0);assert.equal(get('next').disabled,i===11)}
click('restart');click('play');step(500);assert.equal(get('seek').value,poseAt(d,500));click('play');step(700);assert.equal(get('seek').value,poseAt(d,500));click('play');step(700+d.duration);assert.equal(get('seek').value,11);assert.equal(get('play').textContent,'Replay');assert.equal(ticks.size,0);
click('play');assert.equal(get('seek').value,0);step(now+650);click('next');assert.equal(ticks.size,0);assert.equal(get('seek').value,poseAt(d,650)+1);click('prev');assert.equal(get('seek').value,poseAt(d,650));click('play');document.hidden=true;events.visibilitychange();assert.equal(ticks.size,0);click('restart');assert.equal(get('seek').value,0);assert.equal(get('play').textContent,'Play once');
console.log('Timeline all '+(d.duration+3)+' millisecond positions, boundaries and simulated playback/step/pause/seek/reset/visibility passed.');
