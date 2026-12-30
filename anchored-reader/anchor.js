'use strict';
// Pure scroll geometry. Coordinates are relative to viewport at capture.
const Anchor = (() => {
 const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi,v));
 function capture(rects, line, scrollY) {
   if (scrollY <= 0.5 || !rects.length) return {id:'top',fraction:0};
   const r=rects.find(x=>x.bottom>line) || rects[rects.length-1];
   return {id:r.id,fraction:clamp((line-r.top)/Math.max(1,r.bottom-r.top),0,1)};
 }
 function destination(bookmark, rects, line, scrollY, max) {
   if (!bookmark || bookmark.id==='top') return 0;
   const r=rects.find(x=>x.id===bookmark.id);
   if(!r) return clamp(scrollY,0,max);
   return clamp(scrollY+r.top+clamp(bookmark.fraction,0,1)*(r.bottom-r.top)-line,0,max);
 }
 function valid(bookmark,ids){
   return !!bookmark && (bookmark.id==='top'||ids.includes(bookmark.id)) &&
     Number.isFinite(bookmark.fraction) && bookmark.fraction>=0 && bookmark.fraction<=1;
 }
 return {capture,destination,valid};
})();
if(typeof module!=='undefined') module.exports=Anchor;
