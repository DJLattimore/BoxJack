'use strict'
const $=s=>document.querySelector(s),app=$('#app'),E=BJEngine
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const arr=x=>Array.isArray(x)?x:Object.values(x||{}),entries=x=>Object.entries(x||{})
const button=(label,action,cls='',extra='')=>'<button class="'+cls+'" data-action="'+action+'" '+extra+'>'+label+'</button>'
const logo=()=>'<div class="brand"><div class="crown" aria-hidden="true">✦</div><b>BOX<span>JACK</span></b><small>THE KNOCK OFF EDITION</small></div>'
const symbols={alibi:'⌕',defend:'⚖',sponsor:'▣',expert:'✳',draw:'✎',who:'?',pitch:'↗',print:'§',scene:'▶',time:'◴'}
const params=new URLSearchParams(location.search),joinPage=location.pathname.endsWith('join.html')||params.get('join')==='1'
let screen='loading',selected=CATALOG[0].id,mode='',roomCode='',roomData=null,playerData={},busy=false,rendered=-1,localTask=null,pending=false,playerRenderKey='',toastTimer,autoTimer,previewStep=0,phaseFx=-1
let audioVol=JSON.parse(localStorage.bj2audio||'{"music":0.24,"voice":0.8,"fx":0.45}'),audioStarted=false,music=null,musicGame=null,voice=null,voiceTimer=0,ducked=false
function toast(message){$('#toast').textContent=String(message);$('#toast').classList.add('shown');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('shown'),6500)}
function sound(file,vol=audioVol.fx){if(!audioStarted||!vol)return;const a=new Audio('audio/'+file+'.mp3');a.volume=vol;a.play().catch(()=>{})}
function cue(g,i){
 if(!audioStarted||!audioVol.voice||!cuts[g]?.[i])return
 clearTimeout(voiceTimer);voice?.pause();const a=voice=new Audio('audio/'+g+'.mp3'),[start,end]=cuts[g][i]
 ducked=true;if(music)music.volume=audioVol.music*.28;a.volume=audioVol.voice
 a.currentTime=start;a.play().catch(()=>{})
 voiceTimer=setTimeout(()=>{a.pause();ducked=false;if(music)music.volume=audioVol.music},(end-start)*1000+80)
}
function soundtrack(g){
 if(!audioStarted||joinPage)return
 if(musicGame===g&&music){music.volume=audioVol.music*(ducked?.28:1);return}
 const prior=music;musicGame=g;music=new Audio('audio/Track'+(TRACK[g]??10)+'.mp3');music.loop=true;music.volume=audioVol.music*(ducked?.28:1);music.play().catch(()=>{});if(prior)prior.pause()
}
document.addEventListener('pointerdown',()=>{if(!audioStarted){audioStarted=true;if(!joinPage)soundtrack(screen==='stage'?selected:'menu')}},{once:true})
function useTheme(id){const g=byId[id]||byId.alibi;document.body.dataset.game=g.id;document.body.style.setProperty('--accent',g.color);document.body.style.setProperty('--game-base',g.base);document.body.style.setProperty('--game-ink',g.ink)}
function setScreen(s){screen=s;document.body.dataset.screen=s;app.className=s;clearTimeout(autoTimer);if(s!=='start'&&s!=='select')Boxes.dispose();if(s==='stage'||s==='phone')WorldStage.show(selected,s==='phone'?'private':'host');else WorldStage.hide()}
function resetStage(){rendered=-1;localTask=null;phaseFx=-1;clearTimeout(autoTimer)}
function menuStart(){
 if(mode==='online'){Net.stop();mode='';roomData=null}
 setScreen('start');document.body.removeAttribute('data-game');soundtrack('menu')
 app.innerHTML='<header class="startHeader">'+logo()+'</header><div class="shelfStage"><div class="windowLight"></div><div class="plant" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><div id="shelf3d" aria-label="Ten physical board game boxes"></div><div class="shelfPlank"></div></div><footer class="startFooter"><div class="footLeft">'+button('⚙ <span>Settings</span>','settings','square')+button('Join on phone','join','small')+'</div>'+button('<span class="playTri">▶</span> START','start','startButton')+'<div class="footRight">'+button('How to play','help','small')+'</div></footer>'
 Boxes.mount($('#shelf3d'),'shelf',selected,id=>{selected=id;selection()})
}
function selection(){
 setScreen('select');useTheme(selected);soundtrack('menu');let g=byId[selected]
 app.innerHTML='<aside class="gameRail">'+button(logo(),'home','brandButton')+'<nav aria-label="Games">'+CATALOG.map(x=>'<button class="railGame '+(x.id===selected?'active':'')+'" data-pick="'+x.id+'" style="--rail:'+x.color+';--rail-base:'+x.base+';--rail-ink:'+x.ink+'" aria-pressed="'+(x.id===selected)+'"><img alt="" src="'+Packaging.images[x.id].front+'"><span>'+esc(x.name)+'</span><i>›</i></button>').join('')+'</nav><div class="railBottom">'+button('← Main menu','home','quiet')+button('⚙','settings','quiet','aria-label="Settings"')+'</div></aside><section class="gameInfo"><header><div class="genre">'+esc(g.genre)+'</div><h1>'+g.lines.map(x=>'<span>'+esc(x)+'</span>').join('')+'</h1><p class="tagline">'+esc(g.tag)+'</p></header><div class="statsLine"><span><b>3–8</b> players</span><i></i><span><b>'+esc(g.minutes)+'</b> min</span></div><p class="gameDesc">'+esc(g.desc)+'</p><button class="previewCard" data-action="preview"><div class="miniScene '+g.id+'"><span>'+symbols[g.id]+'</span><div><small>'+esc(g.phases[0])+'</small><strong>'+esc(g.phases[1])+'</strong></div><b>▶</b></div><span>GAMEPLAY PREVIEW <b>›</b></span></button><div class="mechanicStrip">'+g.phases.slice(0,4).map((x,i)=>'<span>'+esc(x)+(i<3?' <i>→</i>':'')+'</span>').join('')+'</div>'+button('How to play · narrated guide','tutorial','guideButton')+'</section><section class="displayArea"><div class="showLight"></div><div class="tabletop"></div><div id="largeBox" aria-label="'+esc(g.name)+' physical game box"></div><div class="boxActions">'+button('↻ Rotate box','rotate','quiet')+button('▣ Open box','open','quiet')+'</div></section><footer class="selectionFooter">'+button('←','previous','navArrow','aria-label="Previous game"')+button('→','nextgame','navArrow','aria-label="Next game"')+'<div class="spacer"></div>'+button('▶ LAUNCH GAME','launch','primary launch')+'</footer>'
 Boxes.mount($('#largeBox'),'single',selected,()=>{})
}
function dialog(html,cls=''){
 const d=document.createElement('dialog');d.className=cls;d.innerHTML='<button class="close" data-close aria-label="Close">×</button>'+html;document.body.append(d);d.querySelector('[data-close]').onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal();return d
}
function settings(){
 let d=dialog('<h2>Sound & display</h2>'+['music','voice','fx'].map(x=>'<label class="rangeLabel">'+x[0].toUpperCase()+x.slice(1)+' <output>'+Math.round(audioVol[x]*100)+'%</output><input type="range" min="0" max="100" value="'+Math.round(audioVol[x]*100)+'" data-volume="'+x+'"></label>').join('')+button('Toggle fullscreen','fullscreen','secondary')+'<p class="muted">Motion follows your device’s accessibility setting. The host plays the music and character audio.</p>')
 d.querySelectorAll('[data-volume]').forEach(el=>el.oninput=()=>{audioVol[el.dataset.volume]=el.value/100;el.previousElementSibling.textContent=el.value+'%';localStorage.bj2audio=JSON.stringify(audioVol);if(music)music.volume=audioVol.music*(ducked?.28:1)})
}
function showHelp(){
 let g=byId[selected]
 dialog('<h2>'+esc(screen==='select'?g.name:'A night of BOXJACK')+'</h2>'+(screen==='select'?'<ol>'+g.rules.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>':'<p>Pick one of ten games. Create an online room and give friends the four-letter code or QR code. The host screen shows the game and phones receive private controls.</p><p>Pass & play works offline on one screen. Rehearsal mode uses simulated players for previewing all of the game’s mechanics.</p>')+button('Got it','dismiss','primary'))
}
function launch(){
 const g=byId[selected];const d=dialog('<h2>Open '+esc(g.name)+'</h2><p>'+esc(g.tag)+'</p><div class="modeChoices">'+button('<strong>Host online</strong><small>Shared TV + phones · 3–8 players</small>','online','modeChoice')+button('<strong>Pass & play</strong><small>One device · private turns · offline</small>','local','modeChoice')+button('<strong>Rehearsal</strong><small>Play through a match with simulated players</small>','demo','modeChoice')+'</div><details><summary>How to play</summary><ol>'+g.rules.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></details>','launchDialog')
 sound('openbox')
}
function newLocal(type){
 const isDemo=type==='demo';mode=type;roomCode='LOCAL';resetStage()
 if(isDemo){roomData={host:'local',players:{p0:{name:'Alex',color:0,seat:'0'},p1:{name:'Sam',color:1,seat:'1'},p2:{name:'Jo',color:2,seat:'2'}},state:{game:selected,phase:'lobby',rev:1}};storeLocal();hostRender(roomData);return}
 let d=dialog('<h2>Take your seats</h2><p>Pass the device only when prompted. 3–8 players.</p><form id="localSetup"><div id="nameList">'+[0,1,2].map((x)=>'<label><span style="--token:'+PALETTE[x]+'" class="token">'+(x+1)+'</span><input maxlength="15" required placeholder="Player '+(x+1)+'" value="Player '+(x+1)+'"></label>').join('')+'</div><div class="formRow"><button type="button" id="addSeat">+ Add seat</button><button type="button" id="removeSeat">− Remove seat</button></div><button class="primary" type="submit">Enter lobby</button></form>')
 const list=d.querySelector('#nameList')
 d.querySelector('#addSeat').onclick=()=>{let i=list.children.length;if(i<8)list.insertAdjacentHTML('beforeend','<label><span style="--token:'+PALETTE[i]+'" class="token">'+(i+1)+'</span><input maxlength="15" required value="Player '+(i+1)+'"></label>')}
 d.querySelector('#removeSeat').onclick=()=>{if(list.children.length>3)list.lastElementChild.remove()}
 d.querySelector('form').onsubmit=e=>{e.preventDefault();const names=Array.from(list.querySelectorAll('input'),n=>n.value.trim());if(names.some(x=>!x)||new Set(names.map(x=>x.toLowerCase())).size!==names.length){toast('Give each player a different nickname.');return}roomData={host:'local',players:Object.fromEntries(names.map((name,i)=>['p'+i,{name,color:i,seat:String(i)}])),state:{game:selected,phase:'lobby',rev:1}};d.close();storeLocal();hostRender(roomData)}
}
function storeLocal(){if(mode==='local'||mode==='demo')try{sessionStorage.bj2local=JSON.stringify({mode,room:roomData})}catch{}}
function clearLocal(){delete sessionStorage.bj2local}
async function onlineHost(){
 setScreen('loading');app.innerHTML='<div class="loading">'+logo()+'<h2>Creating an online room…</h2>'+button('Cancel','select','secondary')+'</div>'
 try{let code=await Net.create(selected);if(screen!=='loading'){await Net.close(code);return}mode='online';roomCode=code;resetStage();history.replaceState(null,'','host.html?room='+code);await Net.watchHost(code,onHost,netError)}
 catch(e){mode='';selection();toast(e.message)}
}
function netError(e){
 const message=e?.message||'Connection unavailable. Check Firebase rules and refresh.'
 if(screen==='loading'){mode='';Net.stop();history.replaceState(null,'','index.html');selection()}
 else if(screen==='phone'&&/permission/i.test(message)){Net.stop();playerRenderKey='';joinScreen();history.replaceState(null,'','join.html')}
 toast(message)
}
function onHost(r){if(!r){toast('Room closed.');history.replaceState(null,'','index.html');mode='';roomData=null;selection();return}roomData=r;hostRender(r)}
const playerName=(r,id)=>r.players?.[id]?.name||'Player'
const badge=(p,extra='')=>'<span class="playerChip '+extra+'" style="--token:'+PALETTE[p?.color%8||0]+'"><span class="token">'+esc((p?.name||'?')[0].toUpperCase())+'</span><b>'+esc(p?.name||'Player')+'</b></span>'
function qrFor(s){try{let q=qrcode(0,'M');q.addData(s);q.make();return q.createSvgTag({scalable:true})}catch{return ''}}
function joinLink(){return new URL('join.html?room='+encodeURIComponent(roomCode),location.href).href}
function lobby(r){
 const g=byId[r.state.game],ids=Object.keys(r.players||{}),active=mode==='online'?ids.filter(id=>r.online?.[id]):ids
 app.innerHTML='<div class="gameShell lobby '+g.id+'"><header class="stageNav">'+button('← Collection','exit','quiet')+'<b>'+esc(g.name)+'</b>'+button('⚙','settings','quiet','aria-label="Settings"')+'</header><div class="lobbyMain"><section class="joinCard"><img class="coverMini" src="'+Packaging.images[g.id].front+'" alt="'+esc(g.name)+' cover">'+(mode==='online'?'<div class="joinInfo"><p>Scan to join</p><div class="qr">'+qrFor(joinLink())+'</div><h1>'+esc(roomCode)+'</h1><button data-action="copy">Copy join link</button></div>':'<div class="joinInfo"><small>'+ (mode==='demo'?'REHEARSAL':'PASS & PLAY')+'</small><h1>'+esc(g.name)+'</h1><p>'+ (mode==='demo'?'Players make simulated choices. Click through a complete match.':'Pass the device during private turns.')+'</p></div>')+'</section><section class="waiting"><h1>Take your seats</h1><p>'+active.length+' / 8 players ready</p><div class="seatGrid">'+Array.from({length:8},(_,i)=>{let id=ids.find(k=>Number(r.players[k].seat)===i);return id?badge(r.players[id],!active.includes(id)?'away':''):'<div class="emptySeat">+ <span>Open seat</span></div>'}).join('')+'</div><details><summary>How to play</summary><ol>'+g.rules.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></details>'+button('Watch how to play','tutorial','guideButton')+'</section></div><footer class="stageFooter">'+button(active.length>=3?'Start game →':'Waiting for '+(3-active.length)+' more','begin','primary',active.length<3?'disabled':'')+'</footer></div>'
}
function hostRender(r){
 if(!r?.state)return
 const s=r.state;selected=s.game;useTheme(selected);soundtrack(selected)
 if(screen!=='stage'){setScreen('stage');resetStage()}
 if(s.phase==='lobby'){WorldStage.show(selected);lobby(r);rendered=s.rev;return}
 if(localTask&&localTask.rev===s.rev&&mode==='local')return
 WorldStage.show(selected,s.phase==='over'?'final':'host');const fresh=rendered!==s.rev
 if(!fresh){
  updateProgress(r)
  return
 }
 rendered=s.rev;localTask=null
 if(s.phase==='over'){sound('prize');sound('Crowd1',audioVol.fx*.6);let scores=Object.values(s.score||{}),tie=scores.filter(x=>x===Math.max(...scores)).length>1;cue(selected,tie?38:35)}
 else if(fresh&&s.rev!==phaseFx){phaseFx=s.rev;sound(s.view?.kind==='verdict'?'stamp':'slide',audioVol.fx*.65);if(s.rev>2){const step=r.engine?.step;if(['verdict','ruling','reveal','graded','report','consequences','premiere','event'].includes(step)){sound('Crowd'+(s.rev%2?0:2),audioVol.fx*.3);if(s.rev%3===0)cue(selected,40+(s.rev%2))}}}
 const g=byId[s.game],ended=s.phase==='over',required=Object.keys(s.required||{})
 app.innerHTML='<div class="gameShell '+g.id+'"><header class="stageNav">'+button('← Collection','exit','quiet')+'<div class="gameMark"><span>'+symbols[g.id]+'</span><b>'+esc(g.name)+'</b>'+(mode==='online'?'<small>'+esc(roomCode)+'</small>':'')+'</div>'+button('⚙','settings','quiet','aria-label="Settings"')+'</header><div class="showSet" aria-hidden="true"><div class="castStand"><canvas id="castPortrait" width="420" height="460"></canvas><span>'+esc(g.host)+'</span></div></div><section class="stageContent '+(ended?'finished':'')+'"><div class="stageChapter">'+esc(s.chapter||(ended?'FINAL RESULTS':g.genre))+'</div><h1>'+esc(s.title)+'</h1><p class="stageDetail">'+esc(s.detail)+'</p>'+renderView(s.view,g)+(ended?scoreboard(r,true):'')+'</section><footer class="stageFooter"><div id="progress">'+progressHTML(r)+'</div><div class="stageControls">'+(ended?button('Play again','again','secondary')+button('Choose another game','exit','primary'):mode==='local'&&required.length?button('Pass to next player','pass','primary'):button(required.length?(mode==='demo'?'Simulate choices →':'Resolve →'):'Continue →','advance','primary','id="advanceButton"'))+'</div></footer>'+(!ended?scoreboard(r,false):'')+'</div>'
 if(s.view?.kind==='premiere')filmPlayer(s.view)
 if(window.CastArt)CastArt.paint($('#castPortrait'),g.id,ended?'celebrate':s.view?.kind==='verdict'?'react':'idle')
 updateProgress(r)
}
function progressHTML(r){
 const s=r.state,ids=Object.keys(s.required||{}),done=ids.filter(id=>E.parseAction(r.actions?.[id],s.rev))
 if(!ids.length)return '<span class="muted">'+(s.phase==='over'?'Match complete':'Host controls the next moment')+'</span>'
 return '<div class="progressInfo"><span>'+done.length+' / '+ids.length+' ready</span><div class="progressTrack"><i style="width:'+done.length/ids.length*100+'%"></i></div>'+(mode==='online'&&s.deadline?'<b class="clock" data-end="'+s.deadline+'"></b>':'')+'</div><div class="progressPlayers">'+ids.map(id=>badge(r.players[id],done.includes(id)?'done':'')).join('')+'</div>'
}
function updateProgress(r){
 const p=$('#progress');if(p)p.innerHTML=progressHTML(r)
 const b=$('#advanceButton');if(b&&mode==='online'&&r.state.phase==='play'){const complete=E.ready(r);b.textContent=complete?'Resolve →':'Resolve early →';b.disabled=false}
}
function scoreboard(r,big){
 let s=r.state,g=byId[s.game],score=s.score||{},ids=Object.keys(score).sort((a,b)=>score[b]-score[a]),currency=['pitch','print','sponsor'].includes(g.id)
 if(!ids.length)return ''
 return '<div class="'+(big?'podium':'scoreStrip')+'">'+ids.map((id,i)=>'<div class="scoreItem '+(big&&score[id]===score[ids[0]]?'winner':'')+'"><span class="rank">'+(i+1)+'</span>'+badge(r.players[id])+'<strong>'+(currency?'$':'')+Number(score[id]).toLocaleString()+'</strong></div>').join('')+'</div>'
}
function cards(items){return '<div class="stageCards">'+arr(items).map((v,i)=>'<article class="stageCard '+esc(v.tone||'')+'" style="--i:'+i+'"><h3>'+esc(v.title)+'</h3><p>'+esc(v.body).replace(/\n/g,'<br>')+'</p>'+(v.foot?'<small>'+esc(v.foot)+'</small>':'')+'</article>').join('')+'</div>'}
function canvasSVG(layers){return '<svg class="canvasArt" viewBox="0 0 600 400" role="img" aria-label="Shared player drawing"><rect width="600" height="400" fill="#fffaf0"/>'+arr(layers).map(l=>arr(l.paths).map(p=>{let points=arr(p).filter(x=>Array.isArray(x)&&x.length===2&&x.every(Number.isFinite)).map(([a,b])=>a+','+b);return points.length?'<polyline points="'+points.join(' ')+'" fill="none" stroke="'+(/^#[0-9a-f]{6}$/i.test(l.color)?l.color:'#26363d')+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' : ''}).join('')).join('')+'</svg>'}
function productArt(p){
 const parts=arr(p.parts),palette=['#df8758','#6eb49f','#d0b77e']
 return '<div class="productModel" aria-hidden="true"><div class="orb"></div>'+parts.map((k,i)=>'<div class="component part'+(k%5)+'" style="--pc:'+palette[i%3]+';--ci:'+i+'"><span>'+esc(COMPONENTS[k]?.[0]||'Part')+'</span></div>').join('')+'</div>'
}
function renderView(v={},g){
 const list=arr(v.items);let html=''
 switch(v.kind){
 case 'canvas':html='<div class="galleryCanvas">'+canvasSVG(v.layers)+'<div class="paintLegend">'+arr(v.layers).map(l=>'<span style="--paint:'+esc(l.color)+'">'+esc(l.name)+'</span>').join('')+'</div></div>'+ (list.length?cards(list):'');break
 case 'timeline':html='<div class="timeBoard"><div class="timeTrack">'+[...arr(v.history).map((h,i)=>'<div class="timeNode"><b>'+esc(h.era)+'</b><small>Saved branch '+(i+1)+'</small></div>'),'<div class="timeNode current"><b>Current reality</b><small>ACTIVE</small></div>'].join('')+'</div><div class="statMeters">'+arr(v.stats).map((n,i)=>'<div><span>'+STAT_NAMES[i]+' <b>'+n+'/100</b></span><div><i style="width:'+n+'%;--meter:'+PALETTE[i]+'"></i></div></div>').join('')+'</div></div>'+cards(list);break
 case 'prototype':html='<div class="prototype">'+productArt(v.product||{})+cards(list)+'</div>';break
 case 'market':html='<div class="companyTicker">'+arr(v.companies).map(p=>'<div><b>'+esc(p.brand)+'</b><span>$'+Math.round(p.cash||0).toLocaleString()+'</span></div>').join('')+'</div>'+cards(list);break
 case 'verdict':html='<div class="verdictStamp">'+esc(v.stamp||'VERDICT')+'</div>'+cards(list);break
 case 'court':html='<div class="courtDais"><span class="judgeSeal">⚖</span><b>JUDGE BISCUIT</b>'+(v.speaker?'<small>At the stand · '+esc(v.speaker)+'</small>':'')+'</div>'+cards(list);break
 case 'evidence':html='<div class="evidenceBoard">'+cards(list)+'</div>';break
 case 'broadcast':html='<div class="broadcastFrame"><div class="broadcastSignal"><i></i> LIVE ON 88 <b>CHANNEL 88</b></div>'+cards(list)+(v.list?'<div class="ticker">'+arr(v.list).map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>':'')+'</div>';break
 case 'quiz':html='<div class="quizGrid">'+list.map((v,i)=>'<div class="quizTile" style="--i:'+i+'"><b>'+esc(v.title)+'</b><span>'+esc(v.body)+'</span></div>').join('')+'</div>';break
 case 'chalk':html='<div class="chalkBoard">'+cards(list)+'</div>';break
 case 'contracts':case 'auction':html='<div class="contractDesk">'+cards(list)+'</div>';break
 case 'film':html='<div class="filmStrip">'+cards(list)+'</div>';break
 case 'premiere':html='<div id="movieScreen" class="movieScreen"><small>'+esc(v.movie)+'</small><div id="movieShot"></div><div class="filmControls"><button id="filmPrev" aria-label="Previous take">‹</button><button id="filmPlay">▶ Play film</button><button id="filmNext" aria-label="Next take">›</button></div></div>';break
 case 'gossip':html='<div class="gossipBoard">'+cards(list)+'</div>';break
 case 'workshop':html='<div class="blueprint">'+cards(list)+'</div>';break
 case 'winner':html='<div class="trophy">★</div>';break
 default:html=cards(list)
 }
 return '<div class="stageVisual visual-'+esc(v.kind||'cards')+'">'+html+'</div>'
}
function filmPlayer(v){
 let i=0,playing=false,timer;const takes=arr(v.takes),out=$('#movieShot'),prev=$('#filmPrev'),next=$('#filmNext'),play=$('#filmPlay')
 if(!out||!takes.length)return
 function draw(withSound=false){const t=takes[i];out.innerHTML='<div class="filmCurtain"><div class="filmPerson"></div><div class="filmPerson second"></div><span class="filmSlate">'+esc(t.scene)+'</span><blockquote>'+esc(t.line)+'</blockquote><small>'+esc(t.actor)+' · '+esc(t.fx)+'</small></div>';prev.disabled=i===0;next.disabled=i===takes.length-1;if(withSound){let file={Applause:'Crowd1',Gasp:'Crowd4',Slide:'slide',Stamp:'stamp'}[t.fx];if(file)sound(file)}}
 const stop=()=>{playing=false;clearTimeout(timer);if(play.isConnected)play.textContent='▶ Play film'}
 const run=()=>{if(!out.isConnected||!playing)return stop();draw(true);timer=setTimeout(()=>{if(i<takes.length-1){i++;run()}else stop()},5500)}
 prev.onclick=()=>{stop();i=Math.max(0,i-1);draw(false)};next.onclick=()=>{stop();i=Math.min(takes.length-1,i+1);draw(true)};play.onclick=()=>{if(playing)stop();else{i=0;playing=true;play.textContent='Ⅱ Pause';run()}};draw()
}
// Shared task components. Each game supplies its own actions, help and private information.
function mountTask(el,t,submit,player){
 let values={},drawing=[]
 el.innerHTML='<div class="taskHead"><div class="privateLabel">PRIVATE · '+esc(player?.name||'Your turn')+'</div><h1>'+esc(t.title)+'</h1><p>'+esc(t.detail)+'</p></div>'+ (arr(t.clues).length?'<aside class="privateClues"><b>YOUR PRIVATE INFORMATION</b>'+arr(t.clues).map(x=>'<p>'+esc(x)+'</p>').join('')+'</aside>':'')+(t.note?'<p class="controllerNote">'+esc(t.note)+'</p>':'')+(t.swatch?'<div class="swatch" style="background:'+esc(t.swatch)+'"></div>':'')+'<form id="taskForm"></form>'
 const form=el.querySelector('form'),draftKey=mode==='online'?'bj2draft:'+roomCode+':'+Net.uid+':'+t.rev:null
 let saved={};if(draftKey)try{saved=JSON.parse(sessionStorage.getItem(draftKey)||'{}')}catch{}
 function save(){if(draftKey)try{sessionStorage.setItem(draftKey,JSON.stringify(values))}catch{}}
 for(const f of arr(t.fields)){
  const wrap=document.createElement('fieldset');wrap.className='field field-'+f.kind;wrap.innerHTML='<legend>'+esc(f.label)+'</legend>';form.append(wrap)
  wrap.dataset.field=f.id
  const options=arr(f.options)
  if(f.kind==='choice'||f.kind==='multi'){
   const multi=f.kind==='multi'
   values[f.id]=saved[f.id]??(multi?[]:'')
   wrap.insertAdjacentHTML('beforeend','<div class="choiceList">'+options.map((v,i)=>'<button type="button" class="choice" data-value="'+esc(v.v)+'"><span class="choiceIndex">'+(multi?'＋':String.fromCharCode(65+i))+'</span><span><b>'+esc(v.t)+'</b>'+(v.sub?'<small>'+esc(v.sub)+'</small>':'')+'</span><i></i></button>').join('')+'</div>'+(multi?'<div class="fieldHint">Select '+f.min+(f.max!==f.min?'–'+f.max:'')+'</div>':''))
   const buttons=[...wrap.querySelectorAll('button')]
   function update(){buttons.forEach(b=>{let chosen=multi?values[f.id].includes(b.dataset.value):values[f.id]===b.dataset.value;b.classList.toggle('selected',chosen);b.setAttribute('aria-pressed',String(chosen))});save()}
   buttons.forEach(b=>b.onclick=()=>{if(multi){let a=values[f.id];if(a.includes(b.dataset.value))values[f.id]=a.filter(x=>x!==b.dataset.value);else if(a.length<f.max)a.push(b.dataset.value);else toast('Choose no more than '+f.max+'.')}else{if(f.id==='research'&&values.research==='use')return;values[f.id]=b.dataset.value}update();if(f.id==='research')applyResearch()});update()
  }else if(f.kind==='text'){
   const input=document.createElement('textarea');input.maxLength=f.max;input.rows=f.max>120?3:2;input.placeholder=f.label.startsWith('Optional')?'Optional':'Type here…';input.value=saved[f.id]||'';values[f.id]=input.value;wrap.append(input);input.oninput=()=>{values[f.id]=input.value;save()}
  }else if(f.kind==='number'){
   values[f.id]=Number(saved[f.id]??f.min)
   wrap.insertAdjacentHTML('beforeend','<output class="numberRead">'+values[f.id]+'</output><input type="range" min="'+f.min+'" max="'+f.max+'" step="'+f.step+'" value="'+values[f.id]+'">')
   wrap.querySelector('input').oninput=e=>{values[f.id]=+e.target.value;wrap.querySelector('output').textContent=e.target.value;save()}
  }else if(f.kind==='alloc'){
   values[f.id]=saved[f.id]||Object.fromEntries(options.map(v=>[v.v,0]))
   const draw=()=>{let used=Object.values(values[f.id]).reduce((n,v)=>n+v,0);wrap.innerHTML='<legend>'+esc(f.label)+'</legend><div class="budgetLeft">'+(f.budget-used)+' chips remaining</div>'+options.map(v=>'<div class="allocation"><div><b>'+esc(v.t)+'</b><small>'+esc(v.sub)+'</small></div><button type="button" data-minus="'+esc(v.v)+'" '+(!values[f.id][v.v]?'disabled':'')+'>−</button><strong>'+Number(values[f.id][v.v]||0)+'</strong><button type="button" data-plus="'+esc(v.v)+'" '+(used>=f.budget?'disabled':'')+'>+</button></div>').join('');wrap.querySelectorAll('[data-minus]').forEach(b=>b.onclick=()=>{values[f.id][b.dataset.minus]--;save();draw()});wrap.querySelectorAll('[data-plus]').forEach(b=>b.onclick=()=>{values[f.id][b.dataset.plus]=(values[f.id][b.dataset.plus]||0)+1;save();draw()})};draw()
  }else if(f.kind==='order'){
   values[f.id]=saved[f.id]||options.map(o=>o.v)
   const draw=()=>{wrap.innerHTML='<legend>'+esc(f.label)+'</legend>'+values[f.id].map((v,i)=>'<div class="orderRow"><b>'+ (i+1)+'</b><span>'+esc(options.find(o=>o.v===v)?.t||v)+'</span><button type="button" data-up="'+i+'" '+(!i?'disabled':'')+'>↑</button><button type="button" data-down="'+i+'" '+(i===values[f.id].length-1?'disabled':'')+'>↓</button></div>').join('');for(let b of wrap.querySelectorAll('[data-up],[data-down]'))b.onclick=()=>{let a=values[f.id],i=Number(b.dataset.up??b.dataset.down),j=i+(b.dataset.up!=null?-1:1);[a[i],a[j]]=[a[j],a[i]];save();draw()}};draw()
  }else if(f.kind==='draw'){
   let paths=Array.isArray(saved[f.id])?saved[f.id]:[];values[f.id]=paths
   wrap.insertAdjacentHTML('beforeend','<div class="drawPad"><canvas width="600" height="400"></canvas></div><div class="drawControls"><span class="inkLeft"></span><button type="button" data-undo>Undo my stroke</button></div>')
   const canvas=wrap.querySelector('canvas'),ctx=canvas.getContext('2d');let drawing=false,current
   function draw(){
    ctx.fillStyle='#fffaf0';ctx.fillRect(0,0,600,400);ctx.lineWidth=5;ctx.lineCap=ctx.lineJoin='round'
    const layers=[...arr(f.layers),{color:f.color,paths}]
    for(const layer of layers){ctx.strokeStyle=layer.color;ctx.fillStyle=layer.color;for(const path of arr(layer.paths)){let p=arr(path);if(!p.length)continue;ctx.beginPath();ctx.moveTo(...p[0]);p.slice(1).forEach(a=>ctx.lineTo(...a));ctx.stroke();if(p.length===1){ctx.beginPath();ctx.arc(p[0][0],p[0][1],2.5,0,Math.PI*2);ctx.fill()}}}
    wrap.querySelector('.inkLeft').textContent=(f.limit-paths.length)+' strokes left'
   }
   const point=e=>{let r=canvas.getBoundingClientRect();return [Math.round((e.clientX-r.left)*600/r.width),Math.round((e.clientY-r.top)*400/r.height)]}
   canvas.onpointerdown=e=>{if(paths.length>=f.limit)return;drawing=true;current=[point(e)];paths.push(current);canvas.setPointerCapture(e.pointerId);draw()}
   canvas.onpointermove=e=>{if(!drawing||current.length>=100)return;let p=point(e),last=current.at(-1);if(Math.hypot(p[0]-last[0],p[1]-last[1])>2)current.push(p);draw()}
   canvas.onpointerup=canvas.onpointercancel=()=>{drawing=false;save()}
   wrap.querySelector('[data-undo]').onclick=()=>{paths.pop();save();draw()};draw()
  }
 }
 function applyResearch(){
  if(!t.researchRemove||values.research!=='use')return
  const answer=form.querySelector('[data-field=answer]'),research=form.querySelector('[data-field=research]')
  if(!answer||!research)return
  for(const b of answer.querySelectorAll('.choice'))if(arr(t.researchRemove).includes(b.dataset.value)){b.disabled=true;b.classList.add('eliminated');if(values.answer===b.dataset.value){values.answer='';b.classList.remove('selected');b.setAttribute('aria-pressed','false')}}
  for(const b of research.querySelectorAll('.choice'))if(b.dataset.value==='save')b.disabled=true
  save()
 }
 applyResearch()
 form.insertAdjacentHTML('beforeend','<button type="submit" class="primary lock">Lock it in →</button>')
 form.onsubmit=async e=>{
  e.preventDefault();if(pending)return
  for(const f of arr(t.fields)){if(f.kind==='choice'&&!values[f.id]){toast('Choose an option for '+f.label+'.');return}if(f.kind==='multi'&&values[f.id].length<f.min){toast('Select at least '+f.min+' options.');return}}
  pending=true;form.querySelector('[type=submit]').disabled=true
  try{await submit(E.normalize(t,values));if(draftKey)sessionStorage.removeItem(draftKey)}
  catch(e){toast(e.message);if(form.isConnected)form.querySelector('[type=submit]').disabled=false}
  finally{pending=false}
 }
}
function passNext(){
 const r=roomData,s=r.state,ids=Object.keys(r.tasks||{}).filter(id=>!E.parseAction(r.actions?.[id],s.rev))
 if(!ids.length){transition('next');return}
 const id=ids[0],p=r.players[id];localTask={rev:s.rev,id};WorldStage.show(s.game,'private')
 app.innerHTML='<div class="passScreen"><div class="passCover" style="--token:'+PALETTE[p.color%8]+'"><span class="token big">'+esc(p.name[0])+'</span><div class="privateGame">'+esc(byId[s.game].name)+'</div><small>PASS THE DEVICE TO</small><h1>'+esc(p.name)+'</h1><p>Everyone else, look away.</p>'+button('I’m ready','uncover','primary')+'</div></div>'
}
function uncover(){
 let {id,rev}=localTask||{},r=roomData,t=r.tasks?.[id];if(!t||t.rev!==rev)return;WorldStage.show(r.state.game,'private')
 app.innerHTML='<div class="phoneFrame localPhone"><header>'+badge(r.players[id])+'<b>'+esc(byId[r.state.game].name)+'</b></header><section id="taskArea"></section></div>'
 mountTask($('#taskArea'),t,async values=>{r.actions??={};r.actions[id]={rev,payload:JSON.stringify(values)};storeLocal();localTask=null;rendered=-1;app.replaceChildren();if(E.ready(r))await transition('next');else passNext()},r.players[id])
}
async function transition(cmd){
 if(busy||!roomData)return;busy=true
 try{
  const r=roomData,s=r.state
  if(mode==='online'){await Net.hostCommand(roomCode,s.rev,cmd,selected)}
  else{
   if(cmd==='start'){E.start(r,Date.now());cue(selected,0)}
   else if(cmd==='next'){
    if(mode==='demo'){r.actions=Object.fromEntries(entries(r.tasks).map(([id,t])=>[id,{rev:s.rev,payload:JSON.stringify(E.simulate(t,r.engine))}]))}
    E.next(r,Date.now())
   }else if(cmd==='lobby'){r.state={game:selected,phase:'lobby',rev:s.rev+1};delete r.tasks;delete r.actions;delete r.engine}
   localTask=null;rendered=-1;storeLocal();hostRender(r)
  }
 }catch(e){toast(e.message)}finally{busy=false}
}
async function exitStage(){
 if(!roomData)return selection()
 if(roomData.state.phase==='play'&&!confirm('End this match and return to the collection?'))return
 if(mode==='online'){
  try{await Net.close(roomCode)}catch(e){toast(e.message);return}
  history.replaceState(null,'','index.html')
 }
 resetStage();mode='';roomData=null;clearLocal();selection()
}
function joinScreen(code=''){
 setScreen('join');app.innerHTML='<div class="joinPage">'+logo()+'<form id="joinForm"><h1>Join the party</h1><label>Room code<input name="code" value="'+esc(code)+'" maxlength="4" placeholder="ABCD" autocomplete="off" autocapitalize="characters" required pattern="[A-Za-z]{4}"></label><label>Nickname<input name="name" placeholder="Your name" maxlength="15" required autocomplete="nickname" pattern="[A-Za-z0-9_]{1,15}"></label><fieldset><legend>Choose your color</legend><div class="colorChoices">'+PALETTE.map((c,i)=>'<label style="--token:'+c+'"><input type="radio" name="color" value="'+i+'" '+(!i?'checked':'')+'><span></span></label>').join('')+'</div></fieldset><button class="primary" type="submit">Let’s play →</button></form><p>On a shared screen? <a href="index.html">Back to collection</a></p></div>'
 const form=$('#joinForm');form.onsubmit=async e=>{e.preventDefault();if(busy)return;busy=true;const data=new FormData(form);roomCode=String(data.get('code')).trim().toUpperCase();const b=form.querySelector('button[type=submit]');b.disabled=true;b.textContent='Connecting…';try{await Net.join(roomCode,String(data.get('name')),Number(data.get('color')));history.replaceState(null,'','join.html?room='+roomCode);mode='online';await Net.watchPlayer(roomCode,onPlayer,netError)}catch(e){toast(e.message);b.disabled=false;b.textContent='Let’s play →'}finally{busy=false}}
}
function onPlayer(p){
 playerData=p
 const s=p.state,me=p.players?.[Net.uid]
 if(!s||!me){if(screen==='phone'){Net.stop();playerRenderKey='';joinScreen();history.replaceState(null,'','join.html');toast('Room closed.')}return}
 selected=s.game;useTheme(s.game)
 const t=p.task,a=p.action,submitted=a?.rev===s.rev&&!!a.payload,taskReady=t?.rev===s.rev&&!submitted
 const key=[s.rev,taskReady,submitted,s.phase].join(':')
 if(key===playerRenderKey)return
 playerRenderKey=key;setScreen('phone')
 app.innerHTML='<div class="phoneFrame"><header>'+badge(me)+'<b>'+esc(byId[s.game].name)+'</b></header><section id="taskArea"></section><footer>'+button('Leave room','leave','quiet')+'<span>'+esc(roomCode)+'</span></footer></div>'
 const el=$('#taskArea')
 if(s.phase==='lobby')el.innerHTML='<div class="phoneWait"><div class="token big" style="--token:'+PALETTE[me.color]+'">'+esc(me.name[0])+'</div><h1>You’re in!</h1><p>Wait for the host to start '+esc(byId[s.game].name)+'.</p></div>'
 else if(s.phase==='over')el.innerHTML='<div class="phoneWait"><h1>Match complete</h1><strong class="personalScore">'+Number(s.score?.[Net.uid]||0).toLocaleString()+'</strong><p>Check the shared screen for the winner.</p></div>'
 else if(taskReady)mountTask(el,t,async values=>{await Net.send(roomCode,t.rev,values);el.innerHTML='<div class="phoneWait"><h1>Locked in!</h1><p>Watch the shared screen.</p></div>'},me)
 else el.innerHTML='<div class="phoneWait"><div class="waitGlyph">'+(submitted?'✓':'◴')+'</div><h1>'+ (submitted?'Locked in!':'Watch the big screen')+'</h1><p>'+esc(s.title)+'</p><small>Your points: '+Number(s.score?.[Net.uid]||0).toLocaleString()+'</small></div>'
}
function preview(){
 const g=byId[selected];previewStep=0
 const d=dialog('<h2>'+esc(g.name)+' · Preview</h2><div class="previewSlide"></div><div class="previewNav"><button id="prevPreview">‹</button><button id="nextPreview">Next →</button></div>'+button('Play a rehearsal','rehearse','primary'),'previewDialog')
 const demo={players:{p0:{name:'Alex',color:0},p1:{name:'Sam',color:1},p2:{name:'Jo',color:2}},state:{game:g.id,phase:'lobby',rev:1}}
 E.start(demo,100,42)
 function draw(){let s=demo.state;d.querySelector('.previewSlide').innerHTML='<div class="previewContent"><small>'+esc(s.chapter||g.genre)+'</small><h3>'+esc(s.title)+'</h3><p>'+esc(s.detail)+'</p>'+renderView(s.view,g)+'</div>';d.querySelector('#nextPreview').disabled=s.phase==='over';d.querySelector('#prevPreview').disabled=previewStep===0;if(s.view?.kind==='premiere')filmPlayer(s.view)}
 let historyPreview=[]
 d.querySelector('#nextPreview').onclick=()=>{historyPreview.push(E.copy(demo));demo.actions=Object.fromEntries(entries(demo.tasks).map(([id,t])=>[id,{rev:demo.state.rev,payload:JSON.stringify(E.simulate(t,demo.engine))}]));E.next(demo,100);previewStep++;draw()}
 d.querySelector('#prevPreview').onclick=()=>{let prev=historyPreview.pop();if(prev){for(let k of Object.keys(demo))delete demo[k];Object.assign(demo,prev);previewStep--;draw()}}
 draw()
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return
 if(b.dataset.pick){selected=b.dataset.pick;sound('slide');selection();return}
 const act=b.dataset.action;if(!act)return
 const d=b.closest('dialog');if(['online','local','demo','dismiss','rehearse'].includes(act))d?.close()
 switch(act){
 case 'start':selection();sound('openbox');break
 case 'home':menuStart();break
 case 'select':selection();break
 case 'settings':settings();break
 case 'help':showHelp();break
 case 'dismiss':break
 case 'join':location.href='join.html';break
 case 'launch':launch();break
 case 'rotate':Boxes.rotate();sound('slide');break
 case 'open':Boxes.open();sound('openbox');break
 case 'previous':case 'nextgame':{let i=CATALOG.findIndex(g=>g.id===selected);selected=CATALOG[(i+(act==='previous'?9:1))%10].id;selection();sound('slide');break}
 case 'preview':preview();break
 case 'rehearse':newLocal('demo');break
 case 'online':onlineHost();break
 case 'local':newLocal('local');break
 case 'demo':newLocal('demo');break
 case 'tutorial':Tutorial.open(selected);break
 case 'begin':Tutorial.open(selected,async()=>{if(mode==='online')cue(selected,0);await transition('start')});break
 case 'advance':
  if(mode==='online'&&!E.ready(roomData)&&roomData.state.deadline>Net.clock()&&!confirm('Some players are still working. Resolve anyway?'))return
  await transition('next');break
 case 'pass':passNext();break
 case 'uncover':uncover();break
 case 'again':await transition('lobby');break
 case 'exit':await exitStage();break
 case 'copy':try{await navigator.clipboard.writeText(joinLink());toast('Join link copied.')}catch{prompt('Copy join link',joinLink())}break
 case 'leave':await Net.leave(roomCode);playerRenderKey='';joinScreen();break
 case 'fullscreen':try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('Use your browser’s fullscreen control.')}break
 }
})
document.addEventListener('keydown',e=>{if(screen==='select'&&!document.querySelector('dialog')&&!['INPUT','TEXTAREA'].includes(e.target.tagName)){if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();$('[data-action="'+(e.key==='ArrowLeft'?'previous':'nextgame')+'"]')?.click()}if(e.key==='Escape')menuStart()}else if(screen==='start'&&e.key==='Enter')selection()})
setInterval(()=>{document.querySelectorAll('[data-end]').forEach(el=>{let n=Math.max(0,Math.ceil((Number(el.dataset.end)-Net.clock())/1000));el.textContent=n+'s';el.classList.toggle('urgent',n<=10)})},250)
async function boot(){
 try{
  if(joinPage){
   let code=(params.get('room')||'').toUpperCase();joinScreen(code)
   if(code.match(/^[A-Z]{4}$/)){try{if(await Net.isJoined(code)){roomCode=code;mode='online';await Net.watchPlayer(code,onPlayer,netError)}}catch{}}
   return
  }
  await Packaging.init()
  const code=(params.get('room')||'').toUpperCase()
  if(location.pathname.endsWith('host.html')&&/^[A-Z]{4}$/.test(code)){mode='online';roomCode=code;await Net.watchHost(code,onHost,netError);return}
  if(params.get('resume')==='1'&&sessionStorage.bj2local){let saved=JSON.parse(sessionStorage.bj2local);mode=saved.mode;roomData=saved.room;hostRender(roomData);return}
  menuStart()
 }catch(e){app.innerHTML='<div class="loading"><h1>Could not open BOXJACK</h1><p>'+esc(e.message)+'</p><a href="index.html">Return to collection</a></div>';console.error(e)}
}
boot()
