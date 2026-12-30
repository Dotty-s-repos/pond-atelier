(function(root){
"use strict";
function valid(pal,roles){if(!pal||Object.keys(roles).some(k=>typeof pal[k]!=="string"||!/^#[0-9A-Fa-f]{6}$/.test(pal[k])))throw Error("Use six #RRGGBB role colours.");return Object.fromEntries(Object.keys(roles).map(k=>[k,pal[k].toLowerCase()]));}
function counts(grid){let c={};for(let row of grid)for(let k of row)c[k]=(c[k]||0)+1;return c;}
function rgba(grid,pal,roles){pal=valid(pal,roles);let out=[];for(let row of grid)for(let k of row){if(k==="."){out.push(0,0,0,0);continue;}let x=pal[k];if(!x)throw Error("Unknown role");out.push(parseInt(x.slice(1,3),16),parseInt(x.slice(3,5),16),parseInt(x.slice(5,7),16),255);}return out;}
function svg(grid,pal,roles,focus="all"){
 pal=valid(pal,roles);
 let out='<svg viewBox="0 0 16 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
 for(let y=0;y<grid.length;y++)for(let x=0;x<grid[y].length;x++){const k=grid[y][x];if(k!==".")out+='<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+(focus==="all"||focus===k?pal[k]:"#d9d3c7")+'"/>';}
 return out+"</svg>";
}
function collisions(pal,roles){let d={};let p=valid(pal,roles);for(let k in p)(d[p[k]]??=[]).push(roles[k]);return Object.values(d).filter(x=>x.length>1);}
const api={valid,counts,rgba,svg,collisions};if(typeof module!=="undefined")module.exports=api;else root.PocketPals=api;
})(globalThis);
