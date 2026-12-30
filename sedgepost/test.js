'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');let checks=0;function eq(a,b){assert.equal(JSON.stringify(a),JSON.stringify(b));checks++}
class E{constructor(){this.value='';this.src='';this.textContent='';this.alt='';this.attrs={};this.events={}}setAttribute(k,v){this.attrs[k]=String(v)}addEventListener(k,f){this.events[k]=f}fire(k){this.events[k]()}}
let html=fs.readFileSync('view.html','utf8'),els=Object.fromEntries([...html.matchAll(/\bid="([^"]+)"/g)].map(a=>[a[1],new E()])),context=vm.createContext({document:{getElementById:id=>els[id]}});
for(let [,s]of html.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(s,context);
const D=JSON.parse(html.match(/const DATA=(.*?);<\/script>/s)[1]),e=els;
for(let a of D.cards)for(let b of D.cards){e.formA.value=a.form;e.paletteA.value=a.palette;e.formB.value=b.form;e.paletteB.value=b.palette;e.formB.fire('change');let d=D.diff[a.form+'-'+b.form];
 eq(e.imageA.src,a.src);eq(e.imageB.src,b.src);eq(e.onlyA.textContent,String(d.onlyA));eq(e.onlyB.textContent,String(d.onlyB));eq(e.shared.textContent,String(d.shared));eq(e.diff.src,d.src);e.silhouette.fire('click');eq(e.imageA.src,D.masks[a.form]);eq(e.imageB.src,D.masks[b.form]);eq(e.silhouette.attrs['aria-pressed'],'true');e.color.fire('click');eq(e.imageA.src,a.src);e.swap.fire('click');eq(e.imageA.src,b.src);eq(e.onlyA.textContent,String(d.onlyB));e.same.fire('click');eq(e.onlyA.textContent,'0');eq(e.onlyB.textContent,'0');e.different.fire('click');eq(e.result.textContent.startsWith('Different anatomy'),true)}
fs.writeFileSync('check.json',JSON.stringify({pairs:36,mockUIChecks:checks,overlayPixels:9*440*360},null,2)+'\n');console.log(checks)
