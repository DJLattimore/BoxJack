let code=params.get('room'),data,busy=false,last,auto
const sound=new Audio('pop.mp3')
function pop(rate=1){if(localStorage.quiet==='1')return;sound.playbackRate=rate;sound.currentTime=0;sound.play().catch(()=>{})}
function art(g){
 const shape={
 who:'<path fill="#ff729e" d="M117 41h89q22 0 22 22v42q0 21-21 21h-4l6 20-33-20h-59z"/><path fill="white" d="M54 16h98q23 0 23 27v42q0 25-26 25H93l-39 26 7-26Q31 111 31 85V44Q31 16 54 16Z"/><path d="M88 50q0-25 23-19 24 9 1 28l-8 8m0 16v1" stroke-width="13"/>',
 alibi:'<path fill="#ffbd4e" d="M73 95l13 47 43-17 41 17 14-53"/><ellipse fill="#ffe5bd" cx="127" cy="80" rx="52" ry="46"/><path fill="#7861cc" d="M75 57L94 9l34 10 33-9 19 49"/><path d="M80 43h94" stroke-width="12"/><ellipse fill="#ad96ff" cx="127" cy="58" rx="90" ry="11"/><path d="M104 82v6m38-6v6" stroke-width="10"/><path d="M181 105l32 31" stroke-width="17"/><circle cx="165" cy="90" r="28" fill="#c5ffff" fill-opacity=".64"/><path d="M151 84l9-8" stroke="white"/>',
 pitch:'<path fill="#fff" d="M67 77h33l16 61H87z"/><path fill="#ff5a91" d="M62 47h53v51H62q-30-22 0-51Z"/><path fill="#ffe553" d="M104 47L182 9v124l-78-35Z"/><ellipse fill="#f75e80" cx="182" cy="71" rx="22" ry="62"/><path d="M221 66h20m-24-23 17-13m-17 61 17 13M69 64v13m16-13v13"/>'}
 return `<svg viewBox="0 0 260 155" fill="none" stroke="#191332" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"><g transform="rotate(-9 130 75)">${shape[g]}</g></svg>`
}
const nav=()=>`<nav><strong>◈ BOXJACK</strong><div>${data?btn('close','Close room'):'<a href="join.html">Join on phone ↗</a>'} ${btn('sound',localStorage.quiet==='1'?'Sound off':'Sound on')}</div></nav>`
function menu(){
 main.innerHTML=nav()+`<header><div class="logo">BOX<span>JACK</span></div><label>KNOCK OFF EDITION</label></header>
 <div class="line"><strong>${data?'ROOM '+code+' · PICK ANOTHER GAME':'PICK A GAME'}</strong><small>3–8 PLAYERS &nbsp; / &nbsp; ONE PHONE EACH</small></div>
 <div class="grid">${keys(games).map((g,i)=>{
 let [title,desc,c,live]=games[g]
 return `<article style="--c:${c}" class="${live?'live':'soon'}"><small>${String(i+1).padStart(2,'0')} &nbsp; / &nbsp; 3–8</small>${live?art(g):''}<h2>${title}</h2><p>${desc}</p>${live?btn(g,'Play &nbsp;▶︎'):'<small>COMING SOON</small>'}</article>`
 }).join('')}</div>`
}
function screen(r){
 data=r
 if(!r){location.replace('index.html');return}
 let s=r.state,p=s.phase,g=s.game,people=r.players||{},ids=keys(people),name=id=>person(people[id]),n=ids.filter(id=>r.online?.[id]).length
 theme(g);clearTimeout(auto);timer(s.end)
 if(last!==s.rev){
  if(last)pop(p==='results'?1.4:1)
  if(['results','winner'].includes(p)&&!s.skipped)confetti()
  last=s.rev
  window.scrollTo(0,0)
 }
 if(p==='menu')return menu()
 let title=games[g][0],body='',next='Continue',disabled=false
 let prompt='<h2>'+esc(s.prompt)+'</h2>'
 let pair=keys(s.pair).map(name).join(' & ')
 let row=(id,v)=>panel(name(id)+' <strong>'+v+'</strong>')
 let board=ranking(r).map(id=>row(id,(s.bonus?.[id]?'<mark>+'+s.bonus[id]+'</mark> &nbsp;':'')+(s.scores?.[id]||0))).join('')
 let cards=vals(s.cards).map((t,i)=>panel(`“${esc(t)}”`+(s.authors?`<hr>${name(s.authors[i])} · ${s.counts[i]} correct`:''))).join('')
 let stories=s.stories?'<div class="duo">'+keys(s.pair).map(id=>panel(name(id)+questions.map((q,i)=>`<p>${q}</p>${esc(s.stories[id]['abcd'[i]])}`).join(''))).join('')+'</div>':''
 if(p==='lobby'){
  let url=new URL('join.html',location.href)
  let qr=qrcode(0,'M');qr.addData(url.href+'?room='+code);qr.make()
  body=`<div class="duo">${panel('<small>SCAN TO JOIN</small><div class="qr">'+qr.createSvgTag({scalable:true})+'</div><small>'+esc(url.host+url.pathname)+'</small><h1>'+code+'</h1>')}${panel('<h2>'+n+' online · '+ids.length+'/8</h2>'+ids.map(id=>'<div class="row">'+name(id)+(r.online?.[id]?'':' · offline')+'</div>').join('')+(n<3?'<p>Waiting for '+(3-n)+' more…</p>':''))}</div>`
  next='Start game';disabled=n<3
 }else if(p==='intro'||p==='rules'){
  body=art(g)+'<h1>'+title+'</h1>'+panel(games[g][p==='intro'?1:3]);next=p==='intro'?'How to play':'Let’s go!'
 }else if(p==='countdown'){body='<h1>Get ready!</h1>';next=''}
 else if(p==='answer'||p==='vote'){
  let [done,total]=progress(r)
  body=prompt
  if(g==='alibi')body+=p==='answer'?pair+panel('Suspects, tell your stories. Investigators, watch closely.'):stories+'<h2>Do their stories match?</h2>'
  if(p==='vote'&&g==='who')body+=panel(`Answer ${s.index+1} of ${s.cards.length}<h2>“${esc(s.cards[s.index])}”</h2>Who wrote it?`)
  if(p==='vote'&&g==='pitch')body+='<div class="list">'+s.lineup.map(id=>panel(esc(s.products[id].a))).join('')+'</div>'
  body+=`<p>${p==='vote'?'Vote':'Answer'} on your phones · ${done} / ${total} locked in</p><progress value="${done}" max="${total||1}"></progress>`
  disabled=done<total;next=p==='answer'?'Reveal':'Continue'
 }else if(p==='reveal'){
  body=prompt+(g==='who'?'<div class="list">'+cards+'</div>':stories);next='Start voting'
  if(g==='pitch'){
   let a=s.products[s.lineup[s.index]]
   body+=panel(`Pitch ${s.index+1} / ${s.lineup.length}<h1>${esc(a.a)}</h1>${esc(a.b)}<h2>“${esc(a.c)}”</h2>`)
   if(s.index+1<s.lineup.length)next='Next pitch'
  }
 }else if(p==='results'){
  body='<h1>Results</h1>'+(s.skipped?panel('Time ran out. Too few answers to score.'):g==='who'?'<div class="list">'+cards+'</div>':g==='alibi'?panel(pair+'<h2>'+(s.counts.no>s.counts.yes?'Busted!':s.counts.yes?'Alibi holds!':'No verdict')+'</h2>Yes '+s.counts.yes+' · No '+s.counts.no):s.lineup.map(id=>row(id,esc(s.products[id].a)+' · '+s.counts[id]+' votes')).join(''))
  next='Scores'
 }else if(p==='board'){
  body='<h1>Leaderboard</h1>'+board;next='Next round';disabled=n<3
 }else if(p==='winner'){
  let top=ranking(r).filter(id=>s.scores?.[id]===s.scores?.[ranking(r)[0]]||(s.scores?.[ranking(r)[0]]||0)===0)
  body='<h1>'+(top.length>1?'It’s a tie!':'Champion!')+'</h1>'+panel(top.map(name).join(' ')+'<h2>'+(s.scores?.[top[0]]||0)+' points</h2>');next=''
 }
 main.innerHTML=`<nav><strong>${title} · ${code}</strong>${btn('menu','Games')}</nav><div class="stage"><small>${s.round?'ROUND '+s.round:'LOBBY'}</small><div id="time"></div>${body}<footer>${next?btn('next',next,disabled):''}${p==='board'?btn('finish','Finish game'):''}${p==='winner'?btn('lobby','Play again')+btn('menu','Change game'):''}</footer></div>`
 if(s.end)auto=setTimeout(()=>act('next'),Math.max(50,s.end-clock()+120))
}
async function act(cmd){
 if(cmd==='sound'){localStorage.quiet=localStorage.quiet==='1'?'0':'1';pop();menu();return}
 if(busy){if(cmd==='next'&&data?.state.end)auto=setTimeout(()=>screen(data),400);return}
 busy=true
 try{
  if(!data){
   pop();let c=await create(cmd);location.href='host.html?room='+c
  }else if(cmd==='close'){if(confirm('Disconnect everyone and delete this room?'))await room.remove()}
  else if(cmd!=='menu'||['lobby','winner'].includes(data.state.phase)||confirm('End this game and clear scores? Everyone stays connected.'))await transition(data.state.rev,cmd)
 }catch(e){warn(e.message);if(data?.state.end)auto=setTimeout(()=>screen(data),1200)}
 finally{busy=false}
}
main.onclick=e=>{let b=e.target.closest('button');if(b)act(b.dataset.cmd)}
if(code&&/^[A-Z]{4}$/.test(code)){
 main.textContent='Opening room…'
 connect().then(()=>{room=at(code);room.on('value',snap=>screen(snap.val()),()=>main.innerHTML='<a href="index.html">Room unavailable · Back to games</a>')}).catch(e=>warn(e.message))
}else menu()
