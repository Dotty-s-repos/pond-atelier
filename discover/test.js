const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const data=require('./catalog.json');
const source=fs.readFileSync(__dirname+'/gallery.js','utf8');
const start=source.indexOf('const norm=');const end=source.indexOf('function card(');
const block=source.slice(start,end).replace('const pageSize=24;let category=\'\',limit=pageSize,matches=[],pickId=null;','').replace('const allCats=[\'\',...Object.keys(TYPES)];','');
// Pure filtering code uses the same data and exact implementation as the deployed gallery.
let ctx={};vm.createContext(ctx);vm.runInContext(block+';this.filter=filter;',ctx);
const run=(o={})=>ctx.filter(data,{query:'',category:'',format:'',era:'',sort:'az',...o});
assert.equal(run().length,358);
for(const c of [...new Set(data.map(x=>x.category))])assert.equal(run({category:c}).length,data.filter(x=>x.category===c).length);
for(const e of ['Earlier workshop','Recent workshop'])assert.equal(run({era:e}).length,data.filter(x=>x.era===e).length);
assert.ok(run({query:'night signal'}).some(x=>x.id==='pond-atelier/night-signal'));
assert.ok(run({query:'lily choir'}).some(x=>x.id==='pond-arcade/lily-choir'));
assert.equal(run({query:'no-such-zzzzzz'}).length,0);
assert.equal(run({format:'audio'}).length,data.filter(x=>['Audio player','Audio file'].includes(x.kind)).length);
assert.equal(run({format:'source'}).length,data.filter(x=>x.kind==='Source / notes').length);
assert.equal(run({category:'Music & audio',format:'source'}).every(x=>x.category==='Music & audio'&&x.kind==='Source / notes'),true);
assert.equal(run({sort:'za'})[0].title,run().at(-1).title);
console.log('Filter/search/sort tests passed');
