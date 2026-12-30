"use strict";
const p=require('./model.js'),fs=require('fs'),a=p.cottage();
fs.writeFileSync("postcard.json",p.exportScene(a)+"\n");
let v=[0,1,2,3].map(k=>'<g transform="translate('+(k%2*504)+','+(Math.floor(k/2)*494)+')"><text x="14" y="19" fill="#26333a" font-size="16">'+["Southeast","Northeast","Northwest","Southwest"][k]+'</text><g transform="translate(0,24)">'+p.svg(a,k,'day').replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"")+'</g></g>').join("");
fs.writeFileSync("views.svg",'<svg xmlns="http://www.w3.org/2000/svg" width="1008" height="988" viewBox="0 0 1008 988"><rect width="1008" height="988" fill="#f5f1e7"/>'+v+'</svg>\n');
