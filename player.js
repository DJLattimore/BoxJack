let code=params.get('room')||'',players,state,color=Number(localStorage.bjColor??Math.floor(Math.random()*8)),stop,locked=false
const formJoin=()=>{
 main.innerHTML=`<header><div class="logo">BOX<span>JACK</span></div><label>AFTER HOURS</label></header>
 <form><small>ROOM CODE</small><input id="code" placeholder="ABCD" maxlength="4" required autocapitalize="characters" value="${esc(code)}">
 <small>NICKNAME</small><input id="name" placeholder="Your name" autocomplete="nickname" maxlength="15" pattern="[a-zA-Z0-9_]{1,15}" title="Letters, numbers and underscores only" required>
 <small>PICK YOUR CHARACTER</small><div class="palette">${colors.map((c,i)=>`<button type="button" aria-label="Character ${i+1}" aria-pressed="${i===color}" data-color="${i}">${face(i)}</button>`).join('')}</div><button>Join room →</button></form>`
 $('#name').value=localStorage.bjName||'';$('#code').oninput=e=>e.target.value=e.target.value.toUpperCase().replace(/[^A-Z]/g,'')
 main.querySelectorAll('[data-color]').forEach(b=>b.onclick=()=>{
  $('[aria-pressed=true]').ariaPressed='false';b.ariaPressed='true';color=+b.dataset.color
 })
 $('form').onsubmit=e=>{e.preventDefault();code=$('#code').value.trim().toUpperCase();enter($('#name').value.trim())}
}
async function enter(name){
 if(!/^[A-Z]{4}$/.test(code))return warn('Enter four letters.')
 if(locked)return
 locked=true
 try{
  await join(code,name,color)
  history.replaceState(null,'','?room='+code)
  localStorage.lastRoom=code;if(name)localStorage.bjName=name;localStorage.bjColor=String(color)
  presence()
  main.textContent='Joining…'
  let closed=()=>{delete localStorage.lastRoom;main.innerHTML='<h2>Room closed</h2><a href="join.html">Join another</a>'}
  room.child('players').on('value',v=>{players=v.val();if(!players?.[uid])closed();else if(!state)room.child('state').on('value',v=>v.exists()?show(v.val()):closed(),closed)},closed)
 }catch(e){if(!$('form'))formJoin();warn(e.message)}
 finally{locked=false}
}
function sketch(){
 let c=$('canvas'),ctx=c.getContext('2d')
 ctx.lineWidth=6;ctx.strokeStyle='#231837';ctx.lineCap='round'
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);ctx.beginPath();ctx.moveTo(e.offsetX*c.width/c.clientWidth,e.offsetY*c.height/c.clientHeight)}
 c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId)){ctx.lineTo(e.offsetX*c.width/c.clientWidth,e.offsetY*c.height/c.clientHeight);ctx.stroke()}}
 $('#clear').onclick=()=>ctx.clearRect(0,0,c.width,c.height)
}
function show(s){
 if(s.phase==='lobby'&&state?.phase==='lobby'&&$('#lobbyMode')){
  state=s
  $('#lobbyMode').textContent=options(s).pace+' · '+(options(s).rounds||'Unlimited')+' rounds'
  return
 }
 if(stop)stop()
 state=s;let p=s.phase,g=s.game,me=players[uid],rev=s.rev
 theme(g)
 document.body.dataset.phase=p
 document.body.dataset.game=g;world(g);earn(s,code)
 const draftKey='draft:'+code+':'+uid
 const tag=rev+'-'+s.end
 if(p!=='answer')sessionStorage.removeItem(draftKey)
 const points=s.scores?.[uid]||0,place=1+keys(players).filter(k=>(s.scores?.[k]||0)>points).length
 main.innerHTML=`<nav>${person(me)} <strong>${s.scores?.[uid]||0} pts</strong></nav><small>${code} · ${p==='menu'?'Game selection':games[g][0]}</small>${s.round?' · '+roundText(s):''}${timerView(s)}<div class="device">${sets[g][1]}</div><div id="task"></div>`
 timer(s.end)
 let task=$('#task')
 if(['answer','vote'].includes(p)){
  const total=(g==='who'?s.cards:serial(g)?s.entries:[])?.length||1
  if(p==='vote'&&total>1)task.insertAdjacentHTML('beforebegin','<div class="miniProgress">'+Array.from({length:total},(_,j)=>'<span class="'+(j===s.index?'current':'')+'"></span>').join('')+' '+(s.index+1)+' / '+total+'</div>')
  if(document.visibilityState==='visible'&&navigator.userActivation?.hasBeenActive&&localStorage.bjBuzz!=='off')navigator.vibrate?.(35)
 }
 const wait=t=>task.innerHTML=panel(t)
 if(p==='lobby'||p==='menu'){
  wait(p==='lobby'?mascot(me.color)+'<h2>You’re in!</h2><span id="lobbyMode">'+options(s).pace+' · '+(options(s).rounds||'Unlimited')+' rounds</span>':'The host is picking a game.')
  task.innerHTML+='<details><summary>Lobby sketchpad · private</summary><canvas width="600" height="360"></canvas><button id="clear">Clear</button></details><p><a href="join.html">Switch room</a></p>'
  task.insertAdjacentHTML('beforeend','<button id="bag">Trophy shelf</button>');$('#bag').onclick=collection
  if(navigator.vibrate){const buzz=document.createElement('button');const label=()=>buzz.textContent='Vibration · '+(localStorage.bjBuzz==='off'?'Off':'On');buzz.onclick=()=>{localStorage.bjBuzz=localStorage.bjBuzz==='off'?'on':'off';label()};label();task.append(buzz)}
  sketch();return
 }
 if(p==='intro')return wait(art(g)+'<h2>'+games[g][0]+'</h2>')
 if(p==='rules')return wait(games[g][3])
 if(p==='winner'){confetti();const tied=keys(players).filter(k=>(s.scores?.[k]||0)===points).length>1;return wait(mascot(me.color)+'<h2>'+(place===1?(tied?'You tied for first!':'You won!'):(tied?'Tied at #':'Place #')+place)+'</h2>'+points+' points')}
 if(p==='results'||p==='board')return wait(s.skipped?'Round skipped':'<small>Place #'+place+'</small><h2>+'+(s.bonus?.[uid]||0)+' pts</h2>'+esc(s.notes?.[uid]))
 if(!s.active?.[uid])return wait('You’ll play next round.')
 if(p!=='answer'&&p!=='vote')return wait(p==='countdown'?'Get ready!':p==='reveal'?'Check the big screen. Voting is next.':games[g][1])
 let answer=p==='answer',path=answer?'answers':'votes/'+s.index
 if(g==='alibi'&&!!s.pair[uid]!==answer)return wait(answer?'Investigator! Wait for both stories.':'The investigators are voting.')
 let ref=room.child(path+'/'+uid),sending=false
 wait('Checking your entry…')
 async function render(v){
  if(v.exists()&&v.val().rev===rev)return wait(mascot(me.color)+'<h2>✓ Locked in!</h2>'+cueCards[liveGames.indexOf(g)])
  if(packs[g])return controller(s,task,submit)
  if(!answer&&g==='who'){
   let mine=await room.child('mine/'+uid).once('value')
   if(state!==s)return
   if(mine.val()===s.index)return wait('That’s yours! Keep a straight face.')
  }
  if(answer){
   let fields=g==='who'?['Your answer']:g==='pitch'?['Product name','Description','Slogan']:(s.questions||questions)
   task.innerHTML='<h2>'+esc(s.prompt)+'</h2><form>'+fields.map((t,i)=>`<label>${t}<input name="${'abcd'[i]}" required maxlength="${i===1?150:90}" autocomplete="off"></label>`).join('')+'<button>Lock in</button></form>'
   const draft=JSON.parse(sessionStorage.getItem(draftKey)||'{}')
   const form=$('form')
   form.querySelectorAll('input').forEach(input=>{
    if(draft.tag===tag)input.value=draft.fields[input.name]||''
    let counter=document.createElement('small')
    counter.className='counter';input.before(counter)
    const refresh=()=>counter.textContent=input.value.length+' / '+input.maxLength
    refresh()
    input.oninput=()=>{refresh();sessionStorage.setItem(draftKey,JSON.stringify({tag,fields:Object.fromEntries(new FormData(form))}))}
   })
   $('form').onsubmit=e=>{
    e.preventDefault()
    let a=Object.fromEntries([...new FormData(e.target)].map(([k,v])=>[k,v.trim()]))
    if(vals(a).includes(''))return warn('Fill in each answer.')
    submit(a)
   }
  }else{
   let q=g==='who'?'“'+esc(s.cards[s.index])+'”':g==='pitch'?'Pick your favorite':'Do the stories match?'
   let ids=g==='alibi'?['yes','no']:(g==='who'?keys(s.active):s.lineup).filter(id=>id!==uid)
   task.innerHTML=(g==='who'?'<small>Who wrote this? · '+(s.index+1)+' / '+s.cards.length+'</small>':'')+'<h2>'+q+'</h2>'+(ids.length?ids.map(id=>btn(id,g==='who'?person(players[id]):g==='pitch'?esc(s.products[id].a)+'<br><small>'+esc(s.products[id].c)+'</small>':id==='yes'?'Yes · I believe them':'No · Busted!')).join(''):'No eligible votes.')
   task.querySelectorAll('button').forEach(b=>b.onclick=()=>submit({pick:b.dataset.cmd}))
  }
 }
 async function submit(a){
  if(sending||state!==s)return
  if(!connected||clock()>s.end)return warn('Offline or time’s up.')
  sending=true
  try{await send(path,{...a,rev});if(answer&&state===s)sessionStorage.removeItem(draftKey)}catch{sending=false;warn('Entry rejected. Check the timer and connection.')}
 }
 ref.on('value',render,()=>warn('Unable to load your entry.'))
 stop=()=>ref.off('value',render)
}
// Keep desktop displays out of the controller flow.
if(!navigator.maxTouchPoints || Math.min(screen.width,screen.height)>700){
 const qr=qrcode(0,'M')
 qr.addData(location.href);qr.make()
 main.innerHTML=panel('<h2>Join on your phone</h2><div class="qr">'+qr.createSvgTag({scalable:true})+'</div>Scan with your camera, then enter the room code.')+'<br><a href="index.html">Back to games</a>'
}else if(code&&code===localStorage.lastRoom)enter('')
else formJoin()
