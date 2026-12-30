'use strict';
const fs=require('node:fs'),path=require('node:path'),m=require('./model.js');
const cwd=__dirname,art=require('./art/frog.json'),out=path.join(cwd,'proofs');
fs.mkdirSync(out,{recursive:true});
const encoded=m.encode(art.frames),palette={...art.palette,'#':'#182a2d'};
fs.writeFileSync(path.join(out,'composite.svg'),m.svg(encoded,palette,3,12));
for(let k=0;k<art.frames.length;k++){
  fs.writeFileSync(path.join(out,'frame-'+k+'.svg'),m.svg(art.frames[k],palette,12,12));
  fs.writeFileSync(path.join(out,'phase-'+k+'.svg'),m.svg(m.mask(encoded,art.frames.length,k),palette,3,12));
}
fs.writeFileSync(path.join(out,'strip.json'),JSON.stringify({n:art.frames.length,rows:encoded},null,2)+'\n');
