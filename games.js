const games={
 who:["Who Said That?","Write a wild answer. Guess who wrote the rest.","#bb98ff","Write in secret. Guess each author on your phone. Earn 200 for a hit and 100 for each person you fool."],
 alibi:["The Alibi","Two suspects. One story. Can they sell it?","#70efd0","Suspects answer independently. Each YES gives both suspects 100. If NO wins outright, each NO investigator gets 200. Ties favor the suspects."],
 pitch:["Pitch Please","Turn three random words into a must-have product.","#ff986a","Use the three words as inspiration. Vote for another pitch. Each vote earns 100. Top sellers split the spotlight and each get 300 bonus points."],
 defend:["Defend That!","Argue the indefensible.","#f576bb"],
 sponsor:["Secret Sponsor","Sneak an ad into conversation.","#e7c84d"],
 expert:["Questionable Expert","Bluff your way through a Q&A.","#63befc"],
 draw:["Drawn Together","Pass the pen and finish the sketch.","#9ad851"],
 print:["The Fine Print","Hide a catch in a great deal.","#c5a1ff"],
 scene:["The Missing Scene","Fill in a movie’s missing moment.","#ff808e"],
 time:["The Worst Timeline","Make history go horribly wrong.","#78ddeb"]
}
const keys=o=>Object.keys(o||{}), vals=o=>Object.values(o||{})
function eligible(r,id){
 let s=r.state
 if(!s.active?.[id])return false
 if(packs[s.game])return s.phase==='answer'?(!s.pass||!!s.turn?.[id]):!!keys(r.mine?.[id]?.choices).length
 if(s.phase==='answer')return s.game!=='alibi'||!!s.pair[id]
 if(s.phase!=='vote')return false
 if(s.game==='alibi')return !s.pair[id]
 if(s.game==='who')return r.order[s.index]!==id
 return keys(s.products).some(k=>k!==id)
}
function progress(r){
 let s=r.state, ids=keys(s.active).filter(id=>eligible(r,id))
 let sent=s.phase==='answer'?r.answers:r.votes?.[s.index]
 return [ids.filter(id=>sent?.[id]).length,ids.length]
}
function score(r){
 let s=r.state,v=r.votes||{},counts={},bonus={}
 const add=(id,n)=>bonus[id]=(bonus[id]||0)+n*multiplier(s)
 if(s.game==='who'){
  s.authors=r.order||{}
  keys(r.order).forEach(i=>{
   let author=r.order[i]
   counts[i]=0
   for(let [id,{pick:guess}] of Object.entries(v[i]||{})){
    if(guess===author){add(id,200);counts[i]++}else add(author,100)
   }
  })
 }else if(s.game==='pitch'){
  keys(s.products).forEach(id=>counts[id]=0)
  vals(v[0]).forEach(({pick})=>counts[pick]++)
  let best=Math.max(0,...vals(counts))
  keys(counts).forEach(id=>add(id,100*counts[id]+(best&&counts[id]===best?300:0)))
 }else{
  counts={yes:0,no:0}
  vals(v[0]).forEach(x=>counts[x.pick]++)
  keys(s.pair).forEach(id=>add(id,counts.yes*100))
  if(counts.no>counts.yes)keys(v[0]).filter(id=>v[0][id].pick==='no').forEach(id=>add(id,200))
 }
 s.counts=counts;s.bonus=bonus;s.scores=s.scores||{}
 keys(bonus).forEach(id=>s.scores[id]=(s.scores[id]||0)+bonus[id])
}

const defaults={rounds:3, pace:'Classic', double:false, auto:false}
const pace={Quick:[40,12],Classic:[60,20],Relaxed:[100,35]}
function options(s){return {...defaults,...s.options}}
function finale(s){return !!options(s).rounds && s.round===options(s).rounds}
function multiplier(s){return finale(s)&&options(s).double?2:1}
function explain(r){
 const s=r.state
 s.notes={}
 for(const id of keys(s.active)){
  if(s.game==='who'){
   const hit=keys(r.votes).filter(i=>r.votes[i]?.[id]?.pick===r.order[i]).length
   const index=r.mine?.[id]
   const fooled=vals(r.votes?.[index]).filter(v=>v.pick!==id).length
   s.notes[id]=hit+' correct · '+fooled+' fooled'
  }else if(s.game==='pitch'){
   s.notes[id]=s.products?.[id]?(s.counts[id]+' votes'+(s.bonus?.[id]>100*s.counts[id]*multiplier(s)?' · Top pitch!':'')):'No pitch submitted'
  }else s.notes[id]=s.pair[id]?s.counts.yes+' believed you':s.bonus?.[id]?'Caught the suspects!':'Investigator'
 }
}
