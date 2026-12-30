// Stylized finite snow swirl. Original plate positions at both endpoints.
(function(root){
"use strict";
const LAST=144, FPS=24;
function position(f,i,frame,globe){
 const n=Math.max(0,Math.min(LAST,Math.round(frame)));
 if(n===0||n===LAST)return [f.x,f.y];
 const t=n/LAST, envelope=Math.sin(Math.PI*t)**2;
 const dx=f.x-globe.center[0], dy=f.y-globe.center[1];
 // Moving inward offsets any rounding error at the boundary. Vary angular travel
 // across flakes so the cloud curls rather than rotating like a single cutout.
 const theta=envelope*(1.65*Math.sin(2*Math.PI*t)+1.15*Math.sin(i*2.399963+t*3.1));
 const scale=1-.25*envelope;
 return [Math.round(globe.center[0]+scale*(dx*Math.cos(theta)-dy*Math.sin(theta))),
         Math.round(globe.center[1]+scale*(dx*Math.sin(theta)+dy*Math.cos(theta)))];
}
const api={LAST,FPS,position};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
else root.PocketSnow=api;
})(typeof globalThis!=="undefined"?globalThis:this);
