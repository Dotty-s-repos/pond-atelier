const assert=require('node:assert/strict'),W=require('./orbit'),S=require('./shadow');
const all=[...W.voxels.values()];
const ord=[{col:'x',colSign:1,ray:'z',nearSign:1},{col:'z',colSign:-1,ray:'x',nearSign:1},{col:'x',colSign:-1,ray:'z',nearSign:-1},{col:'z',colSign:1,ray:'x',nearSign:-1}];
let rays=0,voxels=0,guesses=0,oneCell=0;
for(let i=0;i<4;i++){
 let o=ord[i],v=S.views[i],min=Math.min(...all.map(p=>o.colSign*p[o.col])),max=Math.max(...all.map(p=>o.colSign*p[o.col])),bottom=Math.min(...all.map(p=>p.y)),top=Math.max(...all.map(p=>p.y)),grid=[];
 for(let y=top;y>=bottom;y--){let row=[];for(let c=min;c<=max;c++){
  const ray=all.filter(p=>p.y===y&&p[o.col]===c*o.colSign).sort((a,b)=>o.nearSign*(b[o.ray]-a[o.ray]));rays++;voxels+=ray.length;row.push(ray[0]?.c||null)
 }grid.push(row)}
 assert.deepEqual(grid,v.grid);
 assert.deepEqual(v.normalized,v.flipped?grid.map(r=>r.slice().reverse()):grid);
 const sig=g=>g.map(r=>r.map(c=>c?'#':'.').join('')).join('/');
 assert.equal(v.signature,[sig(grid),sig(grid.map(r=>r.slice().reverse()))].sort()[0]);
 assert.equal(v.signature,S.views[(i+2)%4].signature);
 assert.notEqual(v.signature,S.views[(i+1)%4].signature);
 const c=S.cards[i];assert.equal(S.expected(c,false).length,2);assert.deepEqual(S.expected(c,true),[i]);
 const opp=S.views[(i+2)%4];
 const independently=[];
 v.normalized.forEach((r,y)=>r.forEach((m,x)=>{if(m&&m!==opp.normalized[y][x])independently.push({row:y,col:x,material:m})}));
 assert.deepEqual(S.clueOptions(i),independently);oneCell+=independently.length;
 for(const phase of [false,true]){let wins=0;for(let bits=0;bits<16;bits++){guesses++;wins+=S.matches(c,phase,bits)}assert.equal(wins,1)}
}
assert.equal(voxels,all.length*4);
console.log(JSON.stringify({voxels:all.length,rays,rayVoxelVisits:voxels,guesses,distinguishingSamples:oneCell,perCard:S.cards.map(c=>({camera:S.directions[c.dir],shadowCandidates:S.expected(c,false).map(i=>S.directions[i]),sample:c.clue,oneSampleCandidates:S.clueOptions(c.dir).length}))},null,2))
