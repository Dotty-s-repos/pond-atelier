/* Original barrier-grid encoder. One logical pixel has n physical lanes. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.PondShutter=api;})(globalThis,function(){
'use strict';
function validate(frames){
  if(!Array.isArray(frames)||frames.length<2||frames.length>6)throw Error('Expected 2–6 frames');
  const h=frames[0]?.length,w=frames[0]?.[0]?.length;
  if(!Number.isInteger(h)||!Number.isInteger(w)||h<1||w<1||h>64||w>64)throw Error('Expected a 1–64 pixel rectangular frame');
  for(const f of frames){
    if(!Array.isArray(f)||f.length!==h||f.some(r=>typeof r!=='string'||r.length!==w||!/^[\x21-\x7e]+$/.test(r)))throw Error('Frame dimensions or glyphs disagree');
  }
  return {w,h,n:frames.length};
}
function encode(frames){
  const {w,h,n}=validate(frames);
  return Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>frames.map(f=>f[y][x]).join('')).join(''));
}
function validateEncoded(rows,n){
  if(!Number.isInteger(n)||n<2||n>6||!Array.isArray(rows)||!rows.length||rows.length>64||typeof rows[0]!=='string'||rows[0].length%n!==0||rows[0].length/n<1||rows[0].length/n>64||rows.some(r=>typeof r!=='string'||r.length!==rows[0].length||!/^[\x21-\x7e]+$/.test(r)))throw Error('Invalid encoded strip raster');
}
function phaseIndex(n,k){
  if(!Number.isInteger(k)||k<0||k>=n)throw Error('Phase out of range');
}
function recover(rows,n,k){
  validateEncoded(rows,n);phaseIndex(n,k);
  return rows.map(r=>Array.from({length:r.length/n},(_,x)=>r[x*n+k]).join(''));
}
function mask(rows,n,k,ink='#'){
  validateEncoded(rows,n);phaseIndex(n,k);
  if(typeof ink!=='string'||ink.length!==1||!/^[\x21-\x7e]$/.test(ink))throw Error('Invalid mask ink');
  return rows.map(r=>Array.from(r,(c,x)=>x%n===k?c:ink).join(''));
}
function svg(rows,palette,sx=4,sy=sx){
  if(!Array.isArray(rows)||!rows.length||typeof rows[0]!=='string'||!rows[0].length||rows.some(r=>typeof r!=='string'||r.length!==rows[0].length))throw Error('Invalid raster');
  if(!Number.isInteger(sx)||!Number.isInteger(sy)||sx<1||sy<1||sx>32||sy>32)throw Error('Invalid scale');
  const w=rows[0].length,h=rows.length,parts=[];
  for(let y=0;y<h;y++){
    let i=0;
    while(i<w){
      const color=palette[rows[y][i]];
      if(typeof color!=='string'||!/^#[0-9a-fA-F]{6}$/.test(color))throw Error('Missing or invalid hex color');
      let j=i+1;while(j<w&&rows[y][j]===rows[y][i])j++;
      parts.push('<rect x="'+(i*sx)+'" y="'+(y*sy)+'" width="'+((j-i)*sx)+'" height="'+sy+'" fill="'+color+'"/>');i=j;
    }
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" width="'+w*sx+'" height="'+h*sy+'" viewBox="0 0 '+w*sx+' '+h*sy+'" shape-rendering="crispEdges">\n'+parts.join('\n')+'\n</svg>\n';
}
return {validate,encode,recover,mask,svg};
});
