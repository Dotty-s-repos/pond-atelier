(function(root){
"use strict";
const MAX=48,TRAIN=12,SPEEDS={ground:0,match:12,fast:20};
function calc(tick,mode){
 if(!Number.isInteger(tick)||tick<0||tick>MAX||!Object.hasOwn(SPEEDS,mode))throw Error("Invalid controls");
 let time=tick/4,cam=SPEEDS[mode],world=108+TRAIN*time,camera=cam*time,relative=world-camera,poles=[];
 let first=((50-camera)%160+160)%160;
 for(let x=first-160;x<500;x+=160)poles.push(x);
 return {time,cam,world,camera,relative,velocity:TRAIN-cam,poles};
}
function scene(s,images){
 let img=(name,x,y,w,h,extra="")=>'<image href="'+images[name]+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" '+extra+'/>';
 let reflection='<g clip-path="url(#water)"><g transform="translate(0 334) scale(1 -1)" opacity=".28">'+img("carriage",s.relative,75,188,89)+'</g></g>';
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270" width="480" height="270" style="overflow:hidden" aria-hidden="true"><defs><clipPath id="water"><rect x="0" y="170" width="480" height="100"/></clipPath></defs>'+img("sea",0,0,480,270)+reflection+img("carriage",s.relative,75,188,89)+s.poles.map(x=>img("pole",x,0,36,200)).join("")+img("window",0,0,480,270)+'</svg>';
}
const api={MAX,TRAIN,SPEEDS,calc,scene};if(typeof module==="object")module.exports=api;else root.Carriage=api;
})(typeof window==="undefined"?globalThis:window);
