let code=params.get('room')||'',players,state,color=0,stop,locked=false
const formJoin=()=>{
 main.innerHTML=`<header><div class="logo">BOX<span>JACK</span></div><label>KNOCK OFF EDITION</label></header>
 <form><small>ROOM CODE</small><input id="code" placeholder="ABCD" maxlength="4" required autocapitalize="characters" value="${esc(code)}">
 <small>NICKNAME</small><input id="name" placeholder="Your name" autocomplete="nickname" maxlength="15" pattern="[a-zA-Z0-9_]{1,15}" title="Letters, numbers and underscores only" required>
 <small>CHOOSE YOUR COLOR</small><div class="palette">${colors.map((c,i)=>`<button type="button" aria-label="Color ${i+1}" aria-pressed="${i===0}" data-color="${i}">${face(i)}</button>`).join('')}</div><button>Join room ▶</button></form>`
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
  localStorage.lastRoom=code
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
 if(stop)stop()
 state=s;let p=s.phase,g=s.game,me=players[uid],rev=s.rev
 theme(g)
 main.innerHTML=`<nav>${person(me)} <strong>${s.scores?.[uid]||0} pts</strong></nav><small>${code} · ${p==='menu'?'Game selection':games[g][0]}</small><div id="time"></div><div id="task"></div>`
 timer(s.end)
 let task=$('#task')
 const wait=t=>task.innerHTML=panel(t)
 if(p==='lobby'||p==='menu'){
  wait(p==='lobby'?'You’re in! Watch the big screen.':'The host is picking a game.')
  task.innerHTML+='<details><summary>Lobby sketchpad · private</summary><canvas width="600" height="360"></canvas><button id="clear">Clear</button></details><p><a href="join.html">Switch room</a></p>'
  sketch();return
 }
 if(p==='rules')return wait(games[g][3])
 if(p==='winner'){confetti();return wait('Final score · '+(s.scores?.[uid]||0)+' points')}
 if(p==='results'||p==='board')return wait(s.skipped?'Round skipped':'+'+(s.bonus?.[uid]||0)+' points this round')
 if(!s.active?.[uid])return wait('You’ll play next round.')
 if(p!=='answer'&&p!=='vote')return wait(p==='countdown'?'Get ready!':p==='reveal'?'Check the big screen. Voting is next.':games[g][1])
 let answer=p==='answer',path=answer?'answers':'votes/'+s.index
 if(g==='alibi'&&!!s.pair[uid]!==answer)return wait(answer?'Investigator! Wait for both stories.':'The investigators are voting.')
 let ref=room.child(path+'/'+uid)
 wait('Checking your entry…')
 async function render(v){
  if(v.exists())return wait('✓ Locked in! Watch the big screen.')
  if(!answer&&g==='who'){
   let mine=await room.child('mine/'+uid).once('value')
   if(state!==s)return
   if(mine.val()===s.index)return wait('That’s yours! Keep a straight face.')
  }
  if(answer){
   let fields=g==='who'?['Your answer']:g==='pitch'?['Product name','Description','Slogan']:questions
   task.innerHTML='<h2>'+esc(s.prompt)+'</h2><form>'+fields.map((t,i)=>`<label>${t}<input name="${'abcd'[i]}" required maxlength="${i===1?150:90}" autocomplete="off"></label>`).join('')+'<button>Lock in</button></form>'
   $('form').onsubmit=e=>{
    e.preventDefault()
    let a=Object.fromEntries([...new FormData(e.target)].map(([k,v])=>[k,v.trim()]))
    if(vals(a).includes(''))return warn('Fill in each answer.')
    submit(a)
   }
  }else{
   let q=g==='who'?'“'+esc(s.cards[s.index])+'”':g==='pitch'?'Pick your favorite':'Do the stories match?'
   let ids=g==='alibi'?['yes','no']:(g==='who'?keys(s.active):s.lineup).filter(id=>id!==uid)
   task.innerHTML='<h2>'+q+'</h2>'+(ids.length?ids.map(id=>btn(id,g==='who'?person(players[id]):g==='pitch'?esc(s.products[id].a):id==='yes'?'Yes · I believe them':'No · Busted!')).join(''):'No eligible votes.')
   task.querySelectorAll('button').forEach(b=>b.onclick=()=>submit({pick:b.dataset.cmd}))
  }
 }
 async function submit(a){
  if(!connected||clock()>s.end)return warn('Offline or time’s up.')
  try{await send(path,{...a,rev})}catch{warn('Entry rejected. Check the timer and connection.')}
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
