const E=require('../engine.js'),{CATALOG}=require('../catalog.js')
const assert=require('node:assert/strict')
function match(n,id,seed,missing=false){
 let r={players:Object.fromEntries(Array.from({length:n},(_,i)=>['P'+i,{name:'Player '+i,color:i}])),state:{game:id,phase:'lobby',rev:1}}
 E.start(r,100,seed);let count=0,steps=new Set
 while(r.state.phase==='play'&&count++<150){
  steps.add(r.engine.step)
  r.actions=Object.fromEntries(Object.entries(r.tasks||{}).filter((_,i)=>!missing||i%2===0&&count%3!==0).map(([id,t])=>[id,{rev:r.state.rev,payload:JSON.stringify(E.simulate(t,r.engine))}]))
  try{E.next(r,100)}catch(e){console.log('FAIL',n,id,r.engine.step,e.stack);throw e}
  // Simulate Firebase empty arrays/maps being removed.
  r=JSON.parse(JSON.stringify(r,(k,v)=>v&&typeof v==='object'&&!Object.keys(v).length?undefined:v))
 }
 assert.equal(r.state.phase,'over');assert.equal(Object.keys(r.state.score).length,n);assert(Object.values(r.state.score).every(Number.isFinite))
 return {count,steps:steps.size}
}
for(let n of [3,4,8])for(let {id} of CATALOG){
 let result=match(n,id,12345);match(n,id,54321,true)
 console.log(n,id,result)
}
