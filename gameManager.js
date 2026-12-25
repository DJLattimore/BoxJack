// One atomic transition per command. The host owns this reducer.
function advance(r,cmd,now){
 let s=r.state,g=s.game,p=s.phase
 const go=(phase,secs=0)=>{s.phase=phase;s.end=secs?now+secs*1000:0;s.rev++}
 const clear=()=>{for(let k of ['answers','order','votes','mine'])delete r[k]}
 const reset=(game,phase)=>{clear();r.state={game,phase,rev:s.rev+1,round:0}}
 if(cmd==='menu'){reset(g,'menu');return}
 if(cmd==='lobby'){reset(g,'lobby');return}
 if(p==='menu'&&games[cmd]?.[3]){reset(cmd,'lobby');return}
 if(cmd==='finish'&&p==='board'){go('winner');return}
 if(p==='lobby'||p==='board'){
  let ids=keys(r.players).filter(k=>r.online?.[k])
  if(ids.length<3)throw Error('Wait for at least three connected phones.')
  clear()
  let previous=s.prompt
  s=r.state={game:g,rev:s.rev,round:s.round+1,scores:s.scores||{},active:Object.fromEntries(ids.map(i=>[i,true]))}
  s.prompt=g==='pitch'?shuffle(bank.pitch).slice(0,3).join(' • '):shuffle(bank[g].filter(t=>t!==previous))[0]
  if(g==='alibi'){
   let queue=(r.queue||[]).filter(id=>ids.includes(id))
   queue.push(...shuffle(ids.filter(id=>!queue.includes(id))))
   let pair=queue.splice(0,2);r.queue=queue.concat(pair)
   s.pair=Object.fromEntries(pair.map(id=>[id,true]))
  }
  go(s.round===1?'intro':'countdown',3);return
 }
 if(p==='intro')return go('rules')
 if(p==='rules')return go('countdown',3)
 if(p==='countdown')return go('answer',60)
 if(['answer','vote'].includes(p)){
  let [n,total]=progress(r)
  if(now<s.end&&n<total)throw Error('Waiting for submissions.')
 }
 const results=()=>{score(r);go('results',10)}
 if(p==='answer'){
  s.index=0
  let ids=shuffle(keys(r.answers))
  if(!ids.length||g==='alibi'&&ids.length<2){s.skipped=true;return go('results',10)}
  if(g==='who'){
   r.order=ids;r.mine=Object.fromEntries(ids.map((id,i)=>[id,i]));s.cards=ids.map(id=>r.answers[id].a)
  }else if(g==='pitch'){
   s.products=r.answers;s.lineup=ids
  }else s.stories=r.answers
  return go('reveal')
 }
 if(p==='reveal'){
  if(g==='pitch'&&s.index+1<s.lineup.length){s.index++;return go('reveal')}
  s.index=0;return go('vote',20)
 }
 if(p==='vote'){
  if(g==='who'&&s.index+1<s.cards.length){s.index++;return go('vote',20)}
  return results()
 }
 if(p==='results')go('board')
}
