'use strict';
const ChapterClock=(()=>{
 const START=[0,5,8,14,18,25], END=30, modes=['full','start','none'];
 const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
 const chapter=t=>START.filter(x=>x<=t).length-1;
 const initial=()=>({page:0,time:0,follow:true,range:'full',playing:false});
 function act(s,a){
  let n={...s},message='';
  switch(a.type){
   case 'page': n.page=clamp(a.value,0,5);n.follow=false;message='Reading chapter '+(n.page+1)+'. Clock unchanged.';break;
   case 'follow': n.follow=!!a.value;if(n.follow)n.page=chapter(n.time);message=n.follow?'Reader follows clock.':'Reader is independent.';break;
   case 'range': if(!modes.includes(a.value))throw Error('Unknown range');n.range=a.value;message='Simulated seek range: '+a.value+'.';break;
   case 'play': n.playing=!s.playing&&s.time<END;message=n.playing?'Silent clock running.':'Clock paused.';break;
   case 'tick':
    if(n.playing){n.time=Math.min(END,s.time+1);if(n.time===END)n.playing=false;if(n.follow)n.page=chapter(n.time);}
    break;
   case 'seek':
   case 'sync': {
    const target=a.type==='sync'?START[n.page]:clamp(a.value,0,END);
    // Test actual range before applying a seek. Never substitute zero for a requested position.
    if(n.range==='none'||(n.range==='start'&&target!==0)){message='Seek unavailable. Reader and clock kept their positions.';break;}
    n.time=target;if(n.time===END)n.playing=false;if(n.follow)n.page=chapter(n.time);message='Clock moved to '+target+' s.';break;
   }
   case 'reset': n=initial();message='Reset reader and clock.';break;
   default:throw Error('Unknown action');
  }
  return {state:n,message};
 }
 return {START,END,modes,initial,chapter,act};
})();
if(typeof module!=='undefined')module.exports=ChapterClock;
