let code=params.get('room'),data,busy=false,last,auto
function pop(rate=1){booth.effect('pop',rate)}
function screen(r){
 data=r
 if(!r){location.replace('index.html');return}
 let s=r.state,p=s.phase,g=s.game,people=r.players||{},ids=keys(people),name=id=>person(people[id]),n=ids.filter(id=>r.online?.[id]).length
 const fresh=last!==s.rev
 if(!touring){world(p==='menu'?'room':g);booth.stage(r);earn(s,couch?localMatch:code)}
 if(touring&&p==='menu')return
 document.body.dataset.phase=p
 document.body.dataset.game=g
 main.classList.toggle('steady',last===s.rev)
 theme(g);clearTimeout(auto);timer(s.end)
 if(last!==s.rev){
  if(last&&!['board','winner','reveal','vote','results','menu','intro'].includes(p))pop()
  if(['results','winner'].includes(p)&&!s.skipped)confetti()
  last=s.rev
  window.scrollTo(0,0)
 }
 if(p==='menu')return menu()
 if(couch&&['answer','vote'].includes(p)){clearTimeout(auto);return passTurn(r)}
 let title=games[g][0],body='',next='Continue',disabled=false
 let prompt='<h2>'+esc(s.prompt)+'</h2>'
 let pair=keys(s.pair).map(name).join(' & ')
 let row=(id,v)=>panel(name(id)+' <strong>'+v+'</strong>')
 let board=people&&['board','winner'].includes(p)?podium(r):''
 let cards=vals(s.cards).map((t,i)=>panel(`“${esc(t)}”`+(s.authors?`<hr>${name(s.authors[i])} · ${s.counts[i]} correct`:''))).join('')
 let stories=s.stories?'<div class="duo">'+keys(s.pair).map(id=>panel(name(id)+(s.questions||questions).map((q,i)=>`<p>${q}</p>${esc(s.stories[id]['abcd'[i]])}`).join(''))).join('')+'</div>':''
 if(p==='lobby'){
  let url=new URL('join.html',location.href)
  let qr;if(!couch){qr=qrcode(0,'M');qr.addData(url.href+'?room='+code);qr.make()}
  const seats=Array.from({length:8},(_,i)=>{
   let id=ids.find(k=>people[k].seat===String(i))
   return id?`<div class="seat ${r.online?.[id]?'':'away'}">${name(id)}${r.online?.[id]?'':' · offline'}</div>`:`<div class="seat empty">+ &nbsp; Seat ${i+1}</div>`
  }).join('')
  body=`<div class="waiting">${couch?'<section class="ticket localSeat">'+art(g)+'<h2>Pass & play</h2><p>One device · Private turns</p></section>':`<section class="ticket"><small>Scan to join</small><div class="qr">${qr.createSvgTag({scalable:true})}</div><h1>${code}</h1><small>${esc(url.host+url.pathname)}</small>${btn('copy','Copy join link')}</section>`}<div class="party"><h2>${n} ready <small>· ${ids.length}/8 seats</small></h2><div class="seats">${seats}</div>${choices(s)}</div></div>`
  next=n<3?'Waiting for '+(3-n)+' more…':'Start game →';disabled=n<3
 }else if(p==='intro'||p==='rules'){
  body=art(g)+'<h1>'+title+'</h1>'+panel(games[g][p==='intro'?1:3]);next=p==='intro'?'Skip intro':'Let’s go!';if(p==='intro')body=openingTitle(g)
 }else if(p==='countdown'){body='<h1>Get ready!</h1>';next=''}
 else if(p==='answer'||p==='vote'){
  let [done,total]=progress(r)
  body=prompt
  if(p==='answer'&&g!=='alibi')body+=art(g)
  if(options(s).auto&&done===total&&total>0){s={...s,end:Math.min(s.end,clock()+1300)};timer(s.end)}
  if(packs[g])body+=p==='vote'?'<h2>'+(relay(g)&&keys(s.active).length===3?'Rate the other team':packs[g][1])+'</h2>'+gallery(s,people):s.pass?'<p>Pass two · Finish your partner’s work</p>':''
  if(g==='alibi')body+=p==='answer'?pair+panel('Suspects, tell your stories. Investigators, watch closely.'):stories+'<h2>Do their stories match?</h2>'
  if(p==='vote'&&g==='who')body+=panel(`Answer ${s.index+1} of ${s.cards.length}<h2>“${esc(s.cards[s.index])}”</h2>Who wrote it?`)
  if(p==='vote'&&g==='pitch')body+='<div class="list">'+s.lineup.map(id=>panel(esc(s.products[id].a))).join('')+'</div>'
  body+=`<p>${p==='vote'?'Vote':'Answer'} on your phones · ${done} / ${total} locked in</p><progress value="${done}" max="${total||1}"></progress>`
  disabled=done<total;next=p==='answer'?'Reveal':'Continue'
 }else if(p==='reveal'){
  body=prompt+(g==='who'?'<div class="list">'+cards+'</div>':stories);next='Start voting'
  if(packs[g])body+=gallery(s,people)
  if(g==='pitch'){
   let a=s.products[s.lineup[s.index]]
   body+=panel(`Pitch ${s.index+1} / ${s.lineup.length}<h1>${esc(a.a)}</h1>${esc(a.b)}<h2>“${esc(a.c)}”</h2>`)
   if(s.index+1<s.lineup.length)next='Next pitch'
  }
 }else if(p==='results'){
  body='<h1>Results</h1>'+(s.skipped?panel('Time ran out. Too few answers to score.'):packs[g]?gallery(s,people):g==='who'?'<div class="list">'+cards+'</div>':g==='alibi'?panel(pair+'<h2>'+(s.counts.no>s.counts.yes?'Busted!':s.counts.yes?'Alibi holds!':'No verdict')+'</h2>Yes '+s.counts.yes+' · No '+s.counts.no):s.lineup.map(id=>row(id,esc(s.products[id].a)+' · '+s.counts[id]+' votes')).join(''))
  next='Scores'
 }else if(p==='board'){
  body='<h1>Leaderboard</h1>'+board;next=finale(s)?'See winner →':'Next round';disabled=!finale(s)&&n<3
 }else if(p==='winner'){
  let top=ranking(r).filter(id=>s.scores?.[id]===s.scores?.[ranking(r)[0]]||(s.scores?.[ranking(r)[0]]||0)===0)
  body='<h1>'+(top.length>1?'It’s a tie!':'Champion!')+'</h1>'+panel(top.map(name).join(' ')+'<h2>'+(s.scores?.[top[0]]||0)+' points</h2>');next=''
 }
 main.innerHTML=`<nav><strong>${title}${couch?'':' · '+code}</strong><div>${btn('mix','Mix')}${toolKey('full','full','Fullscreen')} ${btn('menu','Games')}</div></nav><div class="stage"><small>${s.round?roundText(s):'LOBBY'}</small>${p==='intro'?'':timerView(s)}${body}<footer>${next?btn('next',next,disabled):''}${p==='board'&&!finale(s)?btn('finish','Finish game'):''}${p==='winner'?btn('lobby','Play again')+btn('menu','Change game'):''}</footer></div>`
 stageLife(r,fresh);polishStage(r,fresh);dressStage(r,fresh);fitStage()
 if(s.end)auto=setTimeout(()=>act('next'),Math.max(50,s.end-clock()+120))
}
async function act(cmd){
 if(!cmd)return
 if($('.collection')&&busy)return
 if(cmd==='library'){allGames();return}
 if(cmd==='table'&&data)return
 if(cmd==='table'&&!busy){setupTable(liveGames[selected]);return}
 if(localAction(cmd)||encoreAction(cmd))return
 if(cmd==='tour'&&!busy){busy=true;await unbox(liveGames[selected]);busy=false;tour(liveGames[selected]);return}
 if(busy&&cmd!=='next')return
 if(cmd==='next'&&data?.state.phase==='intro'&&clock()<data.state.end)booth.silence()
 if(cmd==='full'){
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{warn('Use your browser’s fullscreen control.')}
  return
 }
 if(cmd==='copy'){
  const link=new URL('join.html?room='+code,location.href).href
  try{await navigator.clipboard.writeText(link);warn('Join link copied!')}catch{prompt('Copy this link',link)}
  return
 }
 if(cmd.startsWith('select')||['prev','after','random'].includes(cmd)){
  booth.effect('slide');showcase(cmd==='random'?selected+1+Math.floor(Math.random()*9):cmd==='prev'?selected-1:cmd==='after'?selected+1:Number(cmd.slice(6)));return
 }
 if(cmd.startsWith('preview-')){pop();spotlight(cmd.slice(8));return}
 if(cmd==='sound'){localStorage.quiet=localStorage.quiet==='1'?'0':'1';booth.mix();pop();menu();return}
 if(busy){if(cmd==='next'&&data?.state.end)auto=setTimeout(()=>screen(data),400);return}
 busy=true
 try{
  if(liveGames.includes(cmd))await unbox(cmd)
  if(couch){
   if(cmd==='close'){leaveTable();return}
   if(cmd!=='menu'||['lobby','winner'].includes(data.state.phase)||confirm('End this match?'))tableAdvance(cmd)
   return
  }
  if(!data){
   if(!firebaseConfig.databaseURL){spotlight(cmd);warn('Preview mode · Add your Firebase web config to host a room.');return}
   pop();let c=await create(cmd);history.pushState(null,'','host.html?room='+c);code=c;watchRoom()
  }else if(cmd==='close'){if(confirm('Disconnect everyone and delete this room?'))await room.remove()}
  else if(cmd!=='menu'||['lobby','winner'].includes(data.state.phase)||confirm('End this game and clear scores? Everyone stays connected.'))await transition(data.state.rev,cmd)
 }catch(e){warn(e.code==='auth/admin-restricted-operation'?'Hosting is unavailable. Enable Anonymous sign-in and new user creation in Firebase, or choose Pass & play.':e.message);if($(".collection"))booth.music(10);if(data?.state.end&&!couch)auto=setTimeout(()=>screen(data),1200)}
 finally{busy=false}
}
main.onclick=e=>{let b=e.target.closest('button');if(b)act(b.matches('.case[data-current=true]')?'flip':b.dataset.cmd)}
function watchRoom(){
 main.textContent='Opening room…'
 connect().then(()=>{room=at(code);room.on('value',snap=>screen(snap.val()),()=>main.innerHTML='<a href="index.html">Room unavailable · Back to games</a>')}).catch(e=>warn(e.message))
}
window.addEventListener('popstate',()=>location.reload())
if(code&&/^[A-Z]{4}$/.test(code))watchRoom();else menu()
