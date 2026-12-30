function poseAt(d,t){
 const time=Math.max(0,Math.min(d.duration,t));let end=0;
 for(let i=0;i<d.cels.length;i++){
  end+=d.cels[i].duration;
  if(time<end)return i;
 }
 return d.cels.length-1;
}
function startAt(d,i){return d.cels.slice(0,i).reduce((sum,c)=>sum+c.duration,0)}
if(typeof module!=='undefined')module.exports={poseAt,startAt};
