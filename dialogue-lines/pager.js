"use strict";
const DialogueLines=(()=>{
  const type=typeof PondType==="undefined"?require("./model.js"):PondType;
  function paginate(text,width=167,height=34,gap=1,lineGap=2){
    const integer=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b;
    if(typeof text!=="string"||!integer(width,5,180)||!integer(height,7,70)||!integer(gap,0,3)||!integer(lineGap,0,4))throw RangeError("Invalid text or box dimensions");
    const source=text.replace(/\r\n?/g,"\n"), chars=Array.from(source);
    if(chars.length>2000)throw RangeError("Maximum 2,000 characters");
    const columns=Math.min(30,Math.floor((width+gap)/(5+gap)));
    const rows=Math.min(8,Math.floor((height+lineGap)/(7+lineGap)));
    const lines=[];
    // Source offsets refer to Unicode code points, not UTF-16 code units.
    // A hard newline belongs to the preceding line. Soft wraps consume no
    // additional characters. Spaces, including those at breaks, are retained.
    let start=0;
    for(;;){
      const e=chars.indexOf("\n",start),stop=e<0?chars.length:e;
      if(start===stop)lines.push({from:start,to:stop+(e>=0?1:0),text:"",break:e>=0?"hard":"end"});
      else{
        let i=start;
        while(i<stop){
          let j=Math.min(i+columns,stop);
          if(j<stop){
            for(let k=j-1;k>i;k--)if(chars[k]===" "){j=k+1;break}
          }
          const atEnd=j===stop;
          lines.push({from:i,to:j+(atEnd&&e>=0?1:0),text:chars.slice(i,j).join(""),break:atEnd?(e>=0?"hard":"end"):"soft"});
          i=j;
        }
      }
      if(e<0)break;
      start=e+1;
    }
    const pages=[];
    for(let i=0;i<lines.length;i+=rows){
      const page=lines.slice(i,i+rows);
      const from=page[0].from,to=page.at(-1).to;
      pages.push({from,to,lines:page,transcript:chars.slice(from,to).join("")});
    }
    return {width,height,gap,lineGap,columns,rows,pages,source};
  }
  function bitmap(font,plan,index){
    if(!Number.isInteger(index)||index<0||index>=plan.pages.length)throw RangeError("Invalid page");
    const page=plan.pages[index];
    const r=type.layout(font,page.lines.map(l=>l.text).join("\n"),plan.gap,plan.lineGap);
    if(r.width>plan.width||r.height>plan.height)throw Error("Layout exceeded box");
    const rows=r.rows.map(x=>x.padEnd(plan.width,"0"));
    while(rows.length<plan.height)rows.push("0".repeat(plan.width));
    return {width:plan.width,height:plan.height,rows,replacements:r.replacements};
  }
  return {paginate,bitmap};
})();
if(typeof module!=="undefined")module.exports=DialogueLines;
