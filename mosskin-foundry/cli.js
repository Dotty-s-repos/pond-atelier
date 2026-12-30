'use strict';
const m=require('./model.js');
const [cmd,...args]=process.argv.slice(2);
try{
 if(cmd==='seed'){if(args.length!==1)throw Error('seed UINT32');console.log(m.encode(m.fromSeed(Number(args[0]))))}
 else if(cmd==='traits'){if(args.length!==1)throw Error('traits GENOME');console.log(JSON.stringify(m.traits(m.decode(args[0])),null,2))}
 else if(cmd==='breed'){if(args.length<3||args.length>4||args[3]&&args[3]!=='mutate')throw Error('breed GENOME GENOME UINT32 [mutate]');const r=m.breed(m.decode(args[0]),m.decode(args[1]),Number(args[2]),args[3]==='mutate');console.log(JSON.stringify({...r,code:m.encode(r.genome)},null,2))}
 else if(cmd==='svg'){if(args.length<1||args.length>2)throw Error('svg GENOME [scale]');process.stdout.write(m.svg(m.decode(args[0]),args.length===2?Number(args[1]):8))}
 else throw Error('Commands: seed, traits, breed, svg');
}catch(e){console.error(e.message);process.exitCode=1}
