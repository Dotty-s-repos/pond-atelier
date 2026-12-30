const fs=require('node:fs'),W=require('./orbit');
let views=[W.next(W.base,'front'),W.base,W.next(W.base,'back'),W.next(W.base,'top')];
let b='<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1060" viewBox="0 0 1000 1060"><rect width="1000" height="1060" fill="#eaf0e9"/>';
views.forEach((v,i)=>{let x=(i%2)*500,y=Math.floor(i/2)*530;b+='<g transform="translate('+x+' '+y+')"><rect x="8" y="8" width="484" height="484" rx="14" fill="#d8e5dc"/>'+W.render(v)+'<text x="250" y="512" text-anchor="middle" fill="#244a43" font-family="sans-serif" font-size="16">'+W.describe(v).split('. ')[0]+'</text></g>'});b+='</svg>';fs.writeFileSync('gallery.svg',b);
