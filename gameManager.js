// One atomic transition per command. The host owns this reducer.
function advance(r,cmd,now){
 let s=r.state,g=s.game,p=s.phase
 const opts=options(s), [writing,voting]=pace[opts.pace]
 if(p==='lobby'&&cmd.startsWith('set-')){
  const k=cmd.slice(4)
  const choices={rounds:[3,5,7,0],pace:keys(pace),double:[false,true],auto:[false,true]}[k]
  if(!choices)return
  opts[k]=choices[(choices.indexOf(opts[k])+1)%choices.length]
  s.options=opts;s.rev++;return
 }
 const go=(phase,secs=0)=>{s.phase=phase;s.end=secs?now+secs*1000:0;s.rev++}
 const clear=()=>{for(let k of ['answers','order','votes','mine','first','links','partner','secrets'])delete r[k]}
 const reset=(game,phase)=>{clear();r.state={game,phase,options:opts,rev:s.rev+1,round:0}}
 if(cmd==='menu'){reset(g,'menu');return}
 if(cmd==='lobby'){reset(g,'lobby');return}
 if(p==='menu'&&games[cmd]?.[3]){reset(cmd,'lobby');return}
 if(cmd==='finish'&&p==='board'){go('winner');return}
 if(p==='lobby'||p==='board'){
  if(finale(s))return go('winner')
  let ids=keys(r.players).filter(k=>r.online?.[k])
  if(ids.length<3)throw Error('Wait for at least three connected phones.')
  clear()
  s=r.state={game:g,options:opts,rev:s.rev,round:s.round+1,scores:s.scores||{},active:Object.fromEntries(ids.map(i=>[i,true]))}
  r.decks=r.decks||{}
  let count=g==='pitch'?3:1,deck=r.decks[g]||[]
  if(deck.length<count)deck=shuffle(bank[g])
  s.prompt=deck.splice(0,count).join(' • ')
  r.decks[g]=deck
  if(g==='alibi'){
   s.questions=shuffle(evidence)[0]
   let queue=(r.queue||[]).filter(id=>ids.includes(id))
   queue.push(...shuffle(ids.filter(id=>!queue.includes(id))))
   let pair=queue.splice(0,2);r.queue=queue.concat(pair)
   s.pair=Object.fromEntries(pair.map(id=>[id,true]))
  }
  if(packs[g])prepare(r,ids)
  go(s.round===1?'intro':'countdown',s.round===1?7:3);return
 }
 if(p==='intro')return go('rules')
 if(p==='rules')return go('countdown',3)
 if(p==='countdown')return go('answer',writing)
 if(['answer','vote'].includes(p)){
  let [n,total]=progress(r)
  if(now<s.end&&n<total)throw Error('Waiting for submissions.')
 }
 if(packs[g]&&['answer','reveal','vote'].includes(p))return expand(r,go,writing,voting)
 const results=()=>{score(r);explain(r);go('results',10)}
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
  s.index=0;return go('vote',voting)
 }
 if(p==='vote'){
  if(g==='who'&&s.index+1<s.cards.length){s.index++;return go('vote',voting)}
  return results()
 }
 if(p==='results')go('board')
}
