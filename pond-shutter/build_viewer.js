'use strict';
const fs=require('node:fs'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,p),'utf8');
const html=read('viewer.template.html').replace('/* @MODEL@ */',()=>read('model.js'))
  .replace('/* @ART@ */',()=>'globalThis.POND_ART='+JSON.stringify(JSON.parse(read('art/frog.json'))).replace(/</g,'\\u003c')+';')
  .replace('/* @VIEWER@ */',()=>read('viewer.js'));
fs.writeFileSync(path.join(__dirname,'index.html'),html);
