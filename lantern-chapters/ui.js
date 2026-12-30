(()=>{
const c=ChapterClock,$=id=>document.getElementById(id);
let s=c.initial(),timer=null,painted=-1;
let buttons=chapters.map((a,i)=>{let b=document.createElement('button');b.type='button';b.textContent=(i+1)+'. '+a.title;b.addEventListener('click',()=>dispatch({type:'page',value:i}));$('chapters').append(b);return b});
let ticks=chapters.map((a,i)=>{let b=document.createElement('span');b.textContent=i+1;$('ticks').append(b);return b});
function render(msg){
 const ch=chapters[s.page],clockPage=c.chapter(s.time);
 if(painted!==s.page){$('art').innerHTML=art[s.page];$('caption').textContent=ch.caption;$('title').textContent=ch.title;$('prose').textContent=ch.text;painted=s.page;}
 $('reader-num').textContent='Page '+(s.page+1)+' of 6';
 buttons.forEach((b,i)=>{if(i===s.page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 ticks.forEach((b,i)=>b.className=i===clockPage?'now':'');
 $('time').textContent=s.time+' / 30 s · clock page '+(clockPage+1);
 $('seek').value=String(s.time);
 $('follow').checked=s.follow;
 $('range-mode').value=s.range;
 $('play').textContent=s.playing?'Pause clock':'Play clock';$('play').disabled=s.time===30;
 $('prev').disabled=s.page===0;$('next').disabled=s.page===5;
 $('mode-status').textContent=(s.follow?'Reader follows clock.':'Reader independent of clock.')+' '+(s.playing?'Clock running.':'Clock paused.');
 if(msg)$('status').textContent=msg;
 if(s.playing&&timer===null){timer=setInterval(()=>dispatch({type:'tick'}),1000)}
 if(!s.playing&&timer!==null){clearInterval(timer);timer=null}
}
function dispatch(a){let o=c.act(s,a);s=o.state;render(o.message)}
$('prev').addEventListener('click',()=>dispatch({type:'page',value:s.page-1}));$('next').addEventListener('click',()=>dispatch({type:'page',value:s.page+1}));
$('play').addEventListener('click',()=>dispatch({type:'play'}));$('sync').addEventListener('click',()=>dispatch({type:'sync'}));$('reset').addEventListener('click',()=>dispatch({type:'reset'}));
$('follow').addEventListener('change',e=>dispatch({type:'follow',value:e.target.checked}));
$('range-mode').addEventListener('change',e=>dispatch({type:'range',value:e.target.value}));
$('seek').addEventListener('input',e=>dispatch({type:'seek',value:Number(e.target.value)}));
render('Ready. Read any page or play the silent clock.');
})();
