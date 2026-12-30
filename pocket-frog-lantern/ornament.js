/* Original editable vector ornament. All coordinates and palettes are authored here. */
(function(root){
"use strict";
const palettes={
 pond:{name:"Pond glass",light:"#b7edb3",mid:"#64b987",deep:"#205a4b",rim:"#f8d77b",shadow:"#8c5b32"},
 berry:{name:"Cranberry glass",light:"#ffc4b4",mid:"#c96072",deep:"#672c49",rim:"#f7cb8d",shadow:"#8b4949"},
 night:{name:"Midnight glass",light:"#93d5ee",mid:"#5789b8",deep:"#293157",rim:"#cfdbfb",shadow:"#77719c"}
};
function render(palette="pond",lit=true,frost=false){
 const p=palettes[palette];
 if(!Object.hasOwn(palettes,palette)||typeof lit!=="boolean"||typeof frost!=="boolean")throw Error("Unknown ornament settings");
 const star="M200 250 L220 292 267 299 233 332 241 378 200 356 159 378 167 332 133 299 180 292Z";
 const title=p.name+", "+(lit?"star lit":"star unlit")+", "+(frost?"frosted":"clear");
 const snow=(x,y,r)=>`<g transform="translate(${x} ${y})" stroke="#e8f5ed" stroke-width="1.8" fill="none" stroke-linecap="round"><path d="M0 -${r}V${r} M-${r*.866} -${r/2}L${r*.866} ${r/2} M-${r*.866} ${r/2}L${r*.866} -${r/2}"/><circle r="2.2" fill="#f9fffa"/></g>`;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="520" viewBox="0 0 400 520" role="img" aria-labelledby="pocket-title pocket-desc">
<title id="pocket-title">Pocket Frog Lantern: ${title}</title>
<desc id="pocket-desc">A round frog-shaped glass lantern with brass trim, two bright eyes, a hanging loop and a five-point star in its belly. ${title}.</desc>
<defs>
  <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${p.shadow}"/><stop offset=".25" stop-color="${p.rim}"/><stop offset=".48" stop-color="#fff1c5"/><stop offset=".58" stop-color="${p.rim}"/><stop offset="1" stop-color="${p.shadow}"/></linearGradient>
  <radialGradient id="glass" cx=".31" cy=".13" r=".9"><stop stop-color="${p.light}"/><stop offset=".48" stop-color="${p.mid}"/><stop offset="1" stop-color="${p.deep}"/></radialGradient>
  <radialGradient id="belly" cx=".5" cy=".48" r=".7"><stop stop-color="${lit?"#fff5cb":p.deep}"/><stop offset=".45" stop-color="${lit?p.light:p.mid}"/><stop offset="1" stop-color="${p.deep}"/></radialGradient>
  <radialGradient id="starGlow"><stop stop-color="#fff8ce" stop-opacity=".8"/><stop offset="1" stop-color="#ffe6a0" stop-opacity="0"/></radialGradient>
  <clipPath id="belly-clip"><circle cx="200" cy="312" r="91"/></clipPath>
</defs>
<g id="hanging-loop">
 <path d="M200 103 C160 75 165 36 192 24 C226 7 245 53 213 87 L200 103" fill="none" stroke="${p.deep}" stroke-width="11" stroke-linecap="round"/>
 <path d="M200 103 C160 75 165 36 192 24 C226 7 245 53 213 87 L200 103" fill="none" stroke="url(#brass)" stroke-width="6" stroke-linecap="round"/>
 <path d="M187 102 Q200 94 213 102 L218 119 H182Z" fill="url(#brass)" stroke="${p.shadow}" stroke-width="3"/>
</g>
<g id="frog-glass">
 <path d="M151 119 Q200 105 249 119 C279 98 316 115 323 145 C329 168 310 190 301 198 Q339 234 345 296 Q352 376 296 427 Q258 464 200 470 Q142 464 104 427 Q48 376 55 296 Q61 234 99 198 C90 190 71 168 77 145 C84 115 121 98 151 119Z"
 fill="url(#glass)" stroke="${p.deep}" stroke-width="11" stroke-linejoin="round"/>
 <path d="M151 119 Q200 105 249 119 C279 98 316 115 323 145 C329 168 310 190 301 198 Q339 234 345 296 Q352 376 296 427 Q258 464 200 470 Q142 464 104 427 Q48 376 55 296 Q61 234 99 198 C90 190 71 168 77 145 C84 115 121 98 151 119Z"
 fill="none" stroke="url(#brass)" stroke-width="5"/>
 <path d="M86 268 Q74 319 96 354 M102 226 Q113 211 124 207" fill="none" stroke="#fff" stroke-opacity=".53" stroke-width="7" stroke-linecap="round"/>
 <path d="M319 356 Q303 399 273 418" fill="none" stroke="${p.light}" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/>
 <path d="M111 423 Q144 458 200 460 Q255 456 289 423" fill="none" stroke="${p.deep}" stroke-opacity=".75" stroke-width="9" stroke-linecap="round"/>
</g>
<g id="eyes-and-smile">
 <g fill="${p.deep}" stroke="url(#brass)" stroke-width="4">
 <ellipse cx="119" cy="155" rx="29" ry="31"/><ellipse cx="281" cy="155" rx="29" ry="31"/></g>
 <g fill="#fff8dc"><ellipse cx="119" cy="154" rx="23" ry="25"/><ellipse cx="281" cy="154" rx="23" ry="25"/></g>
 <g fill="#1b3a35"><ellipse cx="126" cy="157" rx="12" ry="16"/><ellipse cx="274" cy="157" rx="12" ry="16"/></g>
 <g fill="#fff"><circle cx="130" cy="148" r="4"/><circle cx="278" cy="148" r="4"/></g>
 <g fill="${p.light}" opacity=".9"><ellipse cx="113" cy="215" rx="14" ry="6"/><ellipse cx="287" cy="215" rx="14" ry="6"/></g>
 <path d="M167 193 Q200 219 233 193" fill="none" stroke="${p.deep}" stroke-width="6" stroke-linecap="round"/>
 <path d="M183 178 h2 M215 178 h2" fill="none" stroke="${p.deep}" stroke-width="4" stroke-linecap="round"/>
</g>
<g id="belly-lens">
 <circle cx="200" cy="312" r="105" fill="${p.deep}" stroke="url(#brass)" stroke-width="8"/>
 <circle cx="200" cy="312" r="91" fill="url(#belly)" stroke="${p.shadow}" stroke-width="2"/>
 <g clip-path="url(#belly-clip)">
  ${lit?'<circle cx="200" cy="312" r="104" fill="url(#starGlow)"/>':''}
  <path d="${star}" fill="${lit?"#fff5c1":p.mid}" stroke="${lit?p.rim:p.light}" stroke-width="4" stroke-linejoin="round" stroke-opacity=".94"/>
  <path d="M200 260 L200 312 260 300 M200 312 L236 366 M200 312 L165 367 M200 312 L142 300" stroke="${lit?"#fffdf2":p.deep}" stroke-width="2.4" fill="none" opacity=".7"/>
  ${frost?`<g id="frost-decoration" opacity=".82">${snow(133,252,13)}${snow(264,252,13)}${snow(122,324,13)}${snow(278,324,13)}${snow(153,380,11)}${snow(247,380,11)}<g fill="#f5fff9" opacity=".75"><circle cx="163" cy="243" r="2.3"/><circle cx="237" cy="243" r="2.3"/><circle cx="130" cy="363" r="2.5"/><circle cx="270" cy="363" r="2.5"/><circle cx="200" cy="389" r="2.8"/></g></g>`:''}
  <path d="M133 270 Q146 245 173 239" stroke="#fff" stroke-opacity=".66" stroke-width="4" stroke-linecap="round" fill="none"/>
 </g>
 <circle cx="200" cy="312" r="98" fill="none" stroke="${p.rim}" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round" opacity=".9"/>
</g>
<g id="little-feet" fill="url(#brass)" stroke="${p.shadow}" stroke-width="2.5">
 <path d="M110 431 Q95 445 101 456 Q121 467 141 452 L150 444 Q135 427 110 431Z"/><path d="M290 431 Q305 445 299 456 Q279 467 259 452 L250 444 Q265 427 290 431Z"/>
 <path d="M108 446 l11 8 M119 440 l11 10 M292 446 l-11 8 M281 440 l-11 10" fill="none" stroke="${p.shadow}" stroke-linecap="round"/>
</g>
<g id="signature"><path d="M190 478 H210" stroke="${p.rim}" stroke-width="2" stroke-linecap="round"/><circle cx="200" cy="485" r="3" fill="${p.rim}"/></g>
</svg>`;
}
const api={palettes,render};if(typeof module!=="undefined")module.exports=api;else root.FrogLantern=api;
})(typeof globalThis==="undefined"?this:globalThis);
