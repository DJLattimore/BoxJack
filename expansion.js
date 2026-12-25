const packs={
 defend:['Take your assigned side. Vote for the best argument. Each vote earns 100 and the winning side earns 100 per speaker.','Best argument?','School should start at midnight|Every house needs a moat|Pets should vote|All meetings should be musicals|Soup is a beverage|Aliens should run the Olympics|Gravity should take weekends off|Replace cars with giant hamsters|Ban matching socks|Teachers should wear capes|Every city needs a king penguin|Everyone gets a personal theme song'],
 sponsor:['Hide your secret word in a story. Everyone else guesses which word was sponsored. Earn 200 for spotting it or 100 per person fooled.','Find the sponsored word','Apologize for missing the wedding|Explain why you got fired|Give a weather report|Review a terrible hotel|Pitch a new holiday|Explain the dent in the car|Deliver a villain monologue|Make a birthday toast|Describe a first date|Report a UFO sighting|Announce your retirement|Tell a ghost story'],
 expert:['Invent a convincing false definition. Spot the real one for 200. Each person who falls for your bluff earns you 100.','Which definition is real?','Petrichor|Apricity|Tittle|Aglet|Glabella|Philtrum|Borborygmus|Limerence|Nibling|Susurrus|Pareidolia|Frazil'],
 draw:['Sketch the start, then finish someone else’s drawing in a second color. Vote for a collaboration you didn’t work on. Both artists earn 100 per vote.','Pick the best collaboration','Build a space pet|Design a terrible superhero|Draw the next Olympic sport|Invent a sea monster|Make a haunted snack|Draw a robot on vacation|Design a villain’s car|Invent a cursed hat|Draw a wizard at work|Create a new dinosaur|Make a monster truck|Draw an underwater birthday'],
 print:['Write a tempting offer and a hidden catch. Predict whether most voters will sign. Earn 100 per signature and 200 for a correct prediction. A tie counts as a pass.','Sign before seeing the catch?','A luxury vacation|Your dream job|A magical power|A celebrity roommate|A personal robot|An unlimited food deal|A free mansion|An exclusive club|An enchanted car|A wish from a genie|A time machine|A private island'],
 scene:['Write a movie setup. A stranger writes the final line. Vote for the funniest scene you didn’t co-write. The opener gets 100 and the closer 200 per vote.','Best final line?','A vampire orders breakfast|A cowboy on the moon|A ghost at a job interview|The world’s last pizza|A spy in a daycare|A shark in court|A royal wedding disaster|Two aliens on a date|A pirate visits the dentist|A talking car breaks up|A wizard fails a driving test|A superhero returns a gift'],
 time:['Change history. Another player predicts the disastrous headline a century later. Vote for the worst future you didn’t create. Both writers earn 150 per vote.','Which future is the worst?','The invention of the wheel|The first moon landing|The birth of the internet|The first Olympic Games|The invention of pizza|The age of dinosaurs|The first airplane flight|The first smartphone|The discovery of fire|The first camera|The invention of money|The first day of school']
}
for(const [g,[rules,q,deck]] of Object.entries(packs)){games[g][3]=rules+(['draw','time','scene'].includes(g)?' Only one eligible entry? Give it 1–3 stars. Each star counts as a vote.':'');bank[g]=deck.split('|')}
const truths=['The smell of rain on dry earth','The warmth of winter sunlight','The dot above a lowercase i or j','The tip of a shoelace','The smooth area between the eyebrows','The groove between the nose and upper lip','A rumbling sound from the intestines','Intense romantic infatuation','A niece or nephew','A soft whispering or rustling sound','Seeing familiar patterns in random shapes','Loose ice crystals in turbulent water']
const relay=g=>['scene','time','draw'].includes(g)
const serial=g=>['print','sponsor'].includes(g)
const sponsors='pickle rocket disco grandma marshmallow bucket pigeon trumpet dolphin waffle elbow magnet pillow helmet cactus shampoo banana sweater toaster goose volcano wizard slipper potato cheese noodle cookie balloon pirate robot'.split(' ')
function prepare(r,ids){
 const s=r.state,g=s.game
 r.mine={}
 const bag=shuffle(sponsors)
 shuffle(ids).forEach((id,i)=>r.mine[id]={hint:g==='sponsor'?bag[i]:g==='defend'?(i%2?'Against':'For'):'',rev:s.rev+1})
}
function ballot(r){
 const s=r.state,g=s.game,i=s.index
 for(let id of keys(s.active)){
  let choices={}
  if(serial(g)){
   if(r.order[i]!==id)choices=g==='print'?{yes:'Sign it',no:'Pass'}:Object.fromEntries(s.entries[i].words.map((word,j)=>['w'+j,word]))
  }else s.entries.forEach((e,j)=>{
   if(r.order[j]!==id&&r.partner?.[j]!==id)choices['e'+j]=g==='draw'?'Sketch '+(j+1):e.a+(e.b?' — '+e.b:'')
  })
  if(relay(g)&&keys(choices).length===1){
   const n=keys(choices)[0].slice(1),label=vals(choices)[0]
   choices={['e'+n]:label,['m'+n]:label,['z'+n]:label}
  }
  r.mine[id]={choices,rev:s.rev+1}
 }
}
function expand(r,go,writing,voting){
 const s=r.state,g=s.game
 const skip=()=>{s.skipped=true;go('results',10)}
 if(s.phase==='answer'){
  let ids=shuffle(keys(r.answers))
  if(!ids.length)return skip()
  if(relay(g)&&!s.pass){
   const ring=shuffle(keys(s.active))
   r.first=r.answers;delete r.answers;r.mine={};r.links={};s.turn={}
   for(let id of ids){
    const to=ring[(ring.indexOf(id)+1)%ring.length]
    r.links[to]=id;r.mine[to]={base:r.first[id].a,rev:s.rev+1};s.turn[to]=true
   }
   s.pass=true;return go('answer',writing)
  }
  if(g==='expert'){
   const real=truths[bank.expert.indexOf(s.prompt)]
   ids=shuffle([...ids.filter(k=>r.answers[k].a.trim().toLowerCase()!==real.toLowerCase()),'REAL'])
   r.answers.REAL={a:real,rev:s.rev}
  }
  s.index=0;r.order=ids
  if(relay(g))r.partner=ids.map(id=>r.links[id])
  s.entries=ids.map(id=>{
   const a=r.answers[id].a
   if(relay(g))return {a:r.first[r.links[id]].a,b:a}
   if(g==='defend')return {a:r.mine[id].hint,b:a}
   if(g==='sponsor'){
    const word=r.mine[id].hint
    const words=[...new Set(a.toLowerCase().match(/[a-z]{3,}/g)||[])]
    return {a,words:shuffle([word,...shuffle(words.filter(w=>w!==word)).slice(0,3)])}
   }
   return {a}
  })
  if(g==='sponsor')r.secrets=ids.map(id=>r.mine[id].hint)
  return go('reveal')
 }
 if(s.phase==='reveal'){ballot(r);return go('vote',voting)}
 if(s.phase!=='vote')return
 if(serial(g)&&s.index+1<s.entries.length){s.index++;ballot(r);return go('vote',voting)}
 const add=(id,n)=>{if(id!=='REAL')s.bonus[id]=(s.bonus[id]||0)+n*multiplier(s)}
 s.bonus={};s.notes={};s.authors=r.order
 if(r.partner)s.partners=r.partner
 const tallies={For:0,Against:0}
 s.entries.forEach((e,j)=>{
  const id=r.order[j],votes=r.votes?.[serial(g)?j:0]||{}
  if(g==='sponsor'){
   e.word=r.secrets[j];let hits=0
   for(const k of keys(votes))if(e.words[+votes[k].pick.slice(1)]===e.word){hits++;add(k,200)}else add(id,100)
   e.result=e.word+' · '+hits+' spotted it'
  }else if(g==='print'){
   const yes=vals(votes).filter(v=>v.pick==='yes').length
   const correct=keys(votes).length>0&&((yes*2>keys(votes).length)===(r.answers[id].c==='Sign'))
   e.b=r.answers[id].b;e.result=yes+' signed · predicted '+r.answers[id].c+(correct?' ✓':'')
   add(id,yes*100+(correct?200:0))
  }else{
   const hits=keys(votes).filter(k=>votes[k].pick.slice(1)===String(j))
   const units=hits.reduce((n,k)=>n+({e:1,m:2,z:3}[votes[k].pick[0]]||0),0)
   e.result=hits.length+' vote'+(hits.length===1?'':'s')
   if(id==='REAL')hits.forEach(k=>add(k,200))
   else{
    add(id,units*(g==='time'?150:g==='scene'?200:100))
    if(relay(g))e.result=units+' support points'
    if(relay(g))add(r.partner[j],units*(g==='time'?150:100))
    if(g==='defend')tallies[e.a]+=hits.length
   }
  }
 })
 if(g==='defend')s.entries.forEach((e,j)=>{if(tallies[e.a]>tallies[e.a==='For'?'Against':'For']){add(r.order[j],100);e.result+=' · Winning side'}})
 for(const id of keys(s.active)){
  const own=r.order.indexOf(id),partner=r.partner?.indexOf(id)??-1,details=[]
  if(own!==-1)details.push((relay(g)?'Finish · ':'')+s.entries[own].result)
  if(partner!==-1)details.push('Start · '+s.entries[partner].result)
  if(g==='expert')details.push(r.order[+r.votes?.[0]?.[id]?.pick?.slice(1)]==='REAL'?'Found the truth':'The truth slipped by')
  if(g==='sponsor')details.push(s.entries.filter((e,j)=>{let pick=r.votes?.[j]?.[id]?.pick;return pick&&e.words[+pick.slice(1)]===e.word}).length+' ads spotted')
  s.notes[id]=details.join(' · ')||'No entry'
 }
 s.scores=s.scores||{}
 keys(s.bonus).forEach(k=>s.scores[k]=(s.scores[k]||0)+s.bonus[k])
 go('results',10)
}
function picture(a,b){
 return '<svg class="paper" viewBox="0 0 320 210">'+[a,b].map((v,i)=>typeof v==='string'&&/^[ML0-9 ,]+$/.test(v)?'<path stroke="'+(i?'#e44175':'#261a4d')+'" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" d="'+v+'"/>':'').join('')+'</svg>'
}
function gallery(s,players){
 const g=s.game,res=s.phase==='results'
 return '<div class="list">'+s.entries.map((e,i)=>{
  if(serial(g)&&s.phase==='vote'&&s.index!==i)return ''
  const author=res?s.authors[i]:null
  return panel('<small>#'+(i+1)+'</small>'+(g==='draw'?picture(e.a,e.b):'<div>'+esc(e.a)+'</div>'+(e.b?'<strong>'+esc(e.b)+'</strong>':''))+(res?'<hr>'+(author==='REAL'?'✓ REAL DEFINITION':person(players[author]))+(s.partners?' + '+person(players[s.partners[i]]):'')+'<p>'+esc(e.result)+'</p>':''))
 }).join('')+'</div>'
}
async function controller(s,task,submit,local){
 const g=s.game
 const mine=local?local.mine:(await room.child('mine/'+uid).once('value')).val()
 if((!local&&state!==s)||!task.isConnected)return
 if(!mine||s.phase==='vote'&&!mine.choices){task.innerHTML=panel('Sit this one out. Watch the big screen!');return}
 if(s.phase==='vote'){
  const rate=keys(mine.choices).some(k=>k.startsWith('m'))
  if(rate){
   const ix=+keys(mine.choices)[0].slice(1),entry=s.entries[ix]
   task.innerHTML='<h2>Rate this team</h2>'+panel(g==='draw'?picture(entry.a,entry.b):esc(entry.a)+'<hr>'+esc(entry.b))+['e','m','z'].map((k,i)=>btn(k+ix,'★'.repeat(i+1))).join('')
   task.querySelectorAll('button').forEach(b=>b.onclick=()=>submit({pick:b.dataset.cmd}))
   return
  }
  task.innerHTML='<h2>'+packs[g][1]+'</h2>'+(serial(g)?panel(esc(s.entries[s.index].a)):'')+keys(mine.choices).map(k=>btn(k,(g==='draw'?picture(s.entries[+k.slice(1)].a,s.entries[+k.slice(1)].b):'')+esc(mine.choices[k]))).join('')
  task.querySelectorAll('button').forEach(b=>b.onclick=()=>submit({pick:b.dataset.cmd}))
  return
 }
 const label={defend:'Argue '+mine.hint,sponsor:'Hide this word · '+mine.hint,expert:'Invent a false definition',draw:s.pass?'Finish in pink':'Start in purple',scene:s.pass?'Deliver the last line':'Write the opening line',time:s.pass?'Headline 100 years later':'Change one event',print:'Your tempting offer'}[g]
 task.innerHTML='<h2>'+esc(s.prompt)+'</h2>'+((mine.base&&g!=='draw')?panel(esc(mine.base)):'')+'<form><label>'+esc(label)+'</label></form>'
 const form=task.querySelector('form'),key='extra-'+(local?local.key+'-'+local.id:code+'-'+uid)
 const saved=JSON.parse(sessionStorage.getItem(key)||'{}')
 const draft=saved.rev===s.rev&&saved.end===s.end?saved.value:null
 function save(value){sessionStorage.setItem(key,JSON.stringify({rev:s.rev,end:s.end,value}))}
 if(g==='draw'){
  form.innerHTML+='<div id="sketch"></div><progress class="inkBar" aria-label="Ink remaining" max="12000"></progress><div class="toolrow"><button type="button" id="undo">↶ Undo</button><button type="button" id="redo">↷ Redo</button><button id="wipe" type="button">Clear</button></div><button>Lock in</button>'
  let strokes=draft||[],pen=null,redo=[]
  const area=$('#sketch')
  function paint(){area.innerHTML=picture(mine.base||strokes.join(''),mine.base?strokes.join(''):'')
   $('.inkBar').value=Math.max(0,12000-strokes.join('').length)
   $('#undo').disabled=!strokes.length;$('#redo').disabled=!redo.length;$('#wipe').disabled=!strokes.length
  }
  paint()
  function point(e){
   const rect=area.getBoundingClientRect()
   return Math.max(0,Math.min(320,Math.round((e.clientX-rect.x)*320/rect.width)))+','+Math.max(0,Math.min(210,Math.round((e.clientY-rect.y)*210/rect.height)))
  }
  area.onpointerdown=e=>{if(pen!==null||strokes.join('').length>11950)return;redo=[];pen=e.pointerId;area.setPointerCapture(pen);const pt=point(e);strokes.push('M'+pt+'L'+pt);paint()}
  area.onpointermove=e=>{if(e.pointerId!==pen||strokes.join('').length>11980)return
   const pt=point(e);if(!strokes.length)return
   const prev=strokes.at(-1).split('L').at(-1).split(',').map(Number),cur=pt.split(',').map(Number)
   if(Math.hypot(prev[0]-cur[0],prev[1]-cur[1])>=2){strokes[strokes.length-1]+='L'+pt;paint()}}
  area.onlostpointercapture=()=>{pen=null;save(strokes)}
  $('#undo').onclick=()=>{if(strokes.length)redo.push([strokes.pop()]);paint();save(strokes)}
  $('#redo').onclick=()=>{if(redo.length)strokes.push(...redo.pop());paint();save(strokes)}
  $('#wipe').onclick=()=>{if(strokes.length)redo.push(strokes.splice(0));paint();save(strokes)}
  form.onsubmit=e=>{e.preventDefault();if(strokes.length)submit({a:strokes.join('')});else warn('Draw a stroke first.')}
  return
 }
 form.innerHTML+='<input name="a" maxlength="90" required autocomplete="off">'+(g==='print'?'<label>Hidden catch<input name="b" maxlength="110" required></label><label>Most players will<select name="c"><option>Sign</option><option>Pass</option></select></label>':'')+'<button>Lock in</button>'
 if(draft)for(let k of keys(draft))form.elements[k].value=draft[k]
 const meter=document.createElement('small');meter.className='limit';form.elements.a.after(meter)
 if(g==='sponsor')meter.className='checklist'
 function refresh(){
  let a=form.elements.a.value
  if(g==='sponsor'){
   const words=new Set(a.toLowerCase().match(/[a-z]{3,}/g)||[]),found=words.delete(mine.hint)
   meter.innerHTML='<span class="'+(found?'yes':'')+'">'+(found?'✓ ':'')+esc(mine.hint)+'</span><span class="'+(words.size>=3?'yes':'')+'">'+Math.min(words.size,3)+' / 3 other words</span>'
  }else meter.textContent=a.length+' / 90'
 }
 refresh()
 form.oninput=()=>{refresh();save(Object.fromEntries(new FormData(form)))}
 form.onsubmit=e=>{
  e.preventDefault()
  const obj=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v.trim()]))
  if(vals(obj).includes(''))return warn('Finish each field.')
  if(g==='sponsor'){
   const words=new Set(obj.a.toLowerCase().match(/[a-z]{3,}/g)||[])
   if(!words.has(mine.hint)||words.size<4)return warn('Use your word and 3 other different words of 3+ letters.')
  }
  submit(obj)
 }
}
