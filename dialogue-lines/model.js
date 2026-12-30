"use strict";
const PondType=(()=>{
const WIDTH=5,HEIGHT=7,MAX_CHARS=240,MAX_LINES=12,MAX_GAP=5;
const keys="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789?!.,-:/+ ";
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function integer(n,lo,hi,name){if(!Number.isInteger(n)||n<lo||n>hi)throw RangeError(name);return n;}
function readFont(data){
 const o=typeof data==="string"?JSON.parse(data):data;
 if(!o||o.version!==1||!o.glyphs||typeof o.glyphs!=="object"||Array.isArray(o.glyphs))throw TypeError("Invalid font");
 const glyphs=Object.create(null);
 if(Object.keys(o.glyphs).length!==keys.length)throw TypeError("Incorrect glyph count");
 for(const k of keys){
   const g=o.glyphs[k];
   if(!own(o.glyphs,k)||!Array.isArray(g)||g.length!==HEIGHT||!g.every(r=>typeof r==="string"&&/^[01]{5}$/.test(r)))throw TypeError("Invalid glyph "+k);
   glyphs[k]=g.slice();
 }
 return {version:1,glyphs};
}
function serialize(font){return JSON.stringify(readFont(font),null,2)+"\n";}
function setPixel(font,key,x,y,ink){
 const f=readFont(font);if(!keys.includes(key)||key.length!==1)throw RangeError("Glyph");
 integer(x,0,4,"column");integer(y,0,6,"row");if(typeof ink!=="boolean")throw TypeError("Ink");
 const row=f.glyphs[key][y];f.glyphs[key][y]=row.slice(0,x)+(ink?"1":"0")+row.slice(x+1);return f;
}
function layout(font,text,gap=1,lineGap=2,align="left"){
 const f=readFont(font);
 if(typeof text!=="string")throw TypeError("Text");
 integer(gap,0,MAX_GAP,"Letter gap");integer(lineGap,0,MAX_GAP,"Line gap");
 if(!["left","center","right"].includes(align))throw RangeError("Alignment");
 const lines=text.replace(/\r\n?/g,"\n").split("\n").map(l=>Array.from(l).map(c=>/[a-z]/.test(c)?c.toUpperCase():c));
 if(lines.length>MAX_LINES||lines.reduce((n,l)=>n+l.length,0)>MAX_CHARS)throw RangeError("Maximum 240 characters and 12 lines");
 const widths=lines.map(l=>l.length?l.length*WIDTH+(l.length-1)*gap:0);
 const width=Math.max(1,...widths),height=lines.length*HEIGHT+(lines.length-1)*lineGap;
 const rows=Array.from({length:height},()=>Array(width).fill("0"));let replacements=0;
 for(let i=0;i<lines.length;i++){
   const spare=width-widths[i],x0=align==="right"?spare:align==="center"?Math.floor(spare/2):0;
   for(let j=0;j<lines[i].length;j++){
     let k=lines[i][j];if(!own(f.glyphs,k)){k="?";replacements++}
     for(let y=0;y<HEIGHT;y++)for(let x=0;x<WIDTH;x++)if(f.glyphs[k][y][x]==="1")rows[i*(HEIGHT+lineGap)+y][x0+j*(WIDTH+gap)+x]="1";
   }
 }
 return {width,height,rows:rows.map(r=>r.join("")),replacements,widths};
}
function validateRaster(r){
 if(!r||!Number.isInteger(r.width)||r.width<1||r.width>MAX_CHARS*(WIDTH+MAX_GAP)||!Number.isInteger(r.height)||r.height<HEIGHT||r.height>MAX_LINES*(HEIGHT+MAX_GAP)||!Array.isArray(r.rows)||r.rows.length!==r.height||!r.rows.every(x=>typeof x==="string"&&x.length===r.width&&/^[01]+$/.test(x)))throw TypeError("Invalid raster");
}
function ascii(r){validateRaster(r);return r.rows.map(x=>x.replace(/0/g," ").replace(/1/g,"#")).join("\n")+"\n";}
function svg(r,scale=8,ink="#174f43",paper="#fff7df"){
 validateRaster(r);integer(scale,1,32,"Scale");
 for(const c of [ink,paper])if(typeof c!=="string"||!/^#[0-9a-fA-F]{6}$/.test(c))throw TypeError("Use six-digit hex colors");
 const parts=[];for(let y=0;y<r.height;y++)for(let x=0;x<r.width;){if(r.rows[y][x]==="0"){x++;continue}let end=x+1;while(end<r.width&&r.rows[y][end]==="1")end++;parts.push('<rect x="'+x+'" y="'+y+'" width="'+(end-x)+'" height="1"/>');x=end;}
 return '<svg xmlns="http://www.w3.org/2000/svg" width="'+r.width*scale+'" height="'+r.height*scale+'" viewBox="0 0 '+r.width+' '+r.height+'" shape-rendering="crispEdges"><rect width="'+r.width+'" height="'+r.height+'" fill="'+paper+'"/><g fill="'+ink+'">'+parts.join("")+'</g></svg>\n';
}
return {keys,readFont,serialize,setPixel,layout,ascii,svg};
})();if(typeof module!=="undefined")module.exports=PondType;
