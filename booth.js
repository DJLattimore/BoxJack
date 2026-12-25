// Audio sprites use speech boundaries measured in seconds from each studio take.
const booth=(()=>{
 let ctx,active,ticket=0,voiceEnd=0,themeId=-1,phase='',roster=[],ready=false,rev=-1,waiting=0,clocked=false,oldOnline=0,hosted=false
 lines.welcome=["Welcome to BOXJACK! Everybody take out your phones. Oh, look at that. Nobody had to move."]
 cuts.welcome=[[0,8]]
 let welcomed=false
 const bg=new Audio(),crowd=new Audio(),cache=new Map(),recent={},pool={}
 let nextCue=null,afterVoice=null,drainTimer,ambience=0,spare=0,roundAt=0,started=0
 const fx=new Audio()
 const prefs=JSON.parse(localStorage.bjMix||'{"voice":90,"music":22,"crowd":48,"subs":true}')
 const muted=()=>localStorage.quiet==='1'
 bg.loop=true
 const subtitle=document.createElement('output')
 subtitle.id='subtitle';document.body.append(subtitle)
 function mix(){
  const goal=muted()?0:prefs.music*(active?0.0012:0.0045)
  clearInterval(ambience)
  if(!goal||bg.paused)bg.volume=goal
  else ambience=setInterval(()=>{let d=goal-bg.volume;if(Math.abs(d)<.001){clearInterval(ambience);bg.volume=goal}else bg.volume+=d*.26},28)
  fx.volume=muted()?0:(prefs.fx??50)*.005
  if(typeof sound!=="undefined")sound.volume=muted()?0:(prefs.fx??50)/100
  crowd.volume=muted()?0:prefs.crowd*(active ? .0018 : .006)
  if(active){active.gain.gain.cancelScheduledValues(ctx.currentTime);active.gain.gain.setTargetAtTime(muted()?0:prefs.voice*.009,ctx.currentTime,.02)}
  subtitle.hidden=muted()||!prefs.subs||!active
  localStorage.bjMix=JSON.stringify(prefs)
 }
 function music(id){
  if(themeId!==id){themeId=id;bg.src='audio/Track'+id+'.mp3'}
  mix()
  if(!muted()&&prefs.music&&ready&&bg.paused)bg.play().catch(()=>{})
 }
 function pick(g,i,n){
  const key=g+'-'+i+'-'+n
  if(!pool[key]?.length)pool[key]=shuffle(Array.from({length:n},(_,k)=>k+i))
  return pool[key].pop()
 }
 function prime(){
  if(!ctx){try{ctx=new AudioContext();ready=true}catch{return}}
  if(ctx.state==='suspended')ctx.resume().catch(()=>{})
  if(themeId>=0)music(themeId)
 }
 function silence(){
  clearTimeout(drainTimer);nextCue=null;afterVoice=null
  ticket++;voiceEnd=0;document.body.classList.remove('speaking')
  if(active){active.source.onended=null;active.source.stop();active=null}
  subtitle.hidden=true;mix()
 }
 async function speak(g,i,n=1,force=false){
  if(!ready||muted())return
  if((active||performance.now()<voiceEnd)&&!force)return
  if(force){nextCue=null;afterVoice=null;clearTimeout(drainTimer)}
  const idx=pick(g,i,n),token=++ticket
  if(!cuts[g]?.[idx])return
  let [start,end]=cuts[g][idx]
  try{
   if(!cache.has(g)){
    if(cache.size>=3)cache.delete(cache.keys().next().value)
    cache.set(g,fetch('audio/'+g+'.mp3').then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b)))
   }
   const buffer=await cache.get(g)
   if(ticket!==token||muted())return
   if(active){active.source.onended=null;active.source.stop();active=null}
   const source=ctx.createBufferSource(),gain=ctx.createGain()
   source.buffer=buffer;source.connect(gain);gain.connect(ctx.destination)
   started=performance.now()
   active={source,gain};mix()
   const pcm=buffer.getChannelData(0)
   let lastFrame=0
   function gesture(){
    if(active?.source!==source){if(!active)document.body.style.removeProperty('--talk');return}
    let t=ctx.currentTime-now
    if(t-lastFrame>.043){
     let k=Math.floor((start+t)*buffer.sampleRate),energy=0
     for(let n=k;n<k+1152;n+=8)energy+=(pcm[n]||0)**2
     document.body.style.setProperty('--talk',Math.min(1,Math.sqrt(energy/144)*4.7).toFixed(2));lastFrame=t
    }
    requestAnimationFrame(gesture)
   }
   requestAnimationFrame(gesture)
   const now=ctx.currentTime,len=end-start
   gain.gain.setValueAtTime(0,now)
   gain.gain.linearRampToValueAtTime(prefs.voice*.009,now+.009)
   gain.gain.setValueAtTime(prefs.voice*.009,now+Math.max(.012,len-.022))
   gain.gain.linearRampToValueAtTime(0,now+len)
   subtitle.textContent=((g==='host'||g==='welcome')?'BOXJACK':stars[liveGames.indexOf(g)])+'  ·  '+lines[g][idx]
   subtitle.hidden=!prefs.subs
   document.body.classList.add('speaking')
   source.onended=()=>{if(active?.source===source){active=null;subtitle.hidden=true;document.body.classList.remove('speaking');mix()
    drainTimer=setTimeout(()=>{const call=nextCue;nextCue=null
     if(call){afterVoice=null;call()}else if(afterVoice){let fn=afterVoice;afterVoice=null;fn()}},280)
   }}
   voiceEnd=performance.now()+(end-start)*1000+250
   source.start(0,start,end-start)
  }catch{cache.delete(g);if(force)warn('Audio unavailable. Open the hosted game and check the audio folder.')}
 }
 function react(i){
  if(!ready||muted()||!prefs.crowd)return
  crowd.src='audio/Crowd'+i+'.mp3';mix();crowd.play().catch(()=>{})
 }
 function prop(g){
  if(!ready||muted()||prefs.fx===0)return
  fx.src='audio/Prop'+liveGames.indexOf(g)+'.mp3';mix();fx.play().catch(()=>{})
 }
 function cue(g,i,n=1,callback){
  const play=()=>{afterVoice=callback||null;voiceEnd=0;speak(g,i,n)}
  if(active)nextCue=play
  else{clearTimeout(drainTimer);nextCue=null;play()}
 }
 function opening(){
  prime()
  if(hosted)return
  hosted=true
  if(!data&&document.body.dataset.phase==='menu')speak('host',0,10)
 }
 window.addEventListener('pointerdown',opening)
 window.addEventListener('keydown',opening)
 function stage(r){
  const s=r.state,g=s.game,p=s.phase,people=keys(r.online).length
  music(p==='menu'?10:liveGames.indexOf(g))
  if(rev===s.rev&&phase===p){
   if(people<oldOnline)speak(g,44)
   if(people>oldOnline&&p==='lobby')speak('host',19+Math.min(8,people))
   if(people>oldOnline&&p!=='lobby')speak(g,45)
   oldOnline=people
   if(['answer','vote'].includes(p)){
    const [done,total]=progress(r)
    if(total!==done&&total-done===1&&done&&waiting!==s.rev){waiting=s.rev;Math.random()>.5?speak(g,47):speak('host',30,4)}
    if(total===done&&total>0&&!options(s).auto&&s.end-clock()>10000)speak('host',35,3)
   }
   return
  }
  oldOnline=people;rev=s.rev;phase=p;clocked=false
  // Finish the sentence already on air. Drop stale requests, keeping only the newest phase.
  clearTimeout(drainTimer);ticket++;nextCue=null;afterVoice=null
  if(!active)voiceEnd=0
  const say=(i,n=1)=>cue(g,i,n)
  if(p==='reveal'&&(!s.index||g==='pitch'))prop(g)
  if(p==='answer'){roundAt=performance.now();spare=0}
  if(p==='menu'){speak('host',45);return}
  if(p==='lobby'&&couch){say(0,3);return}
  if(p==='lobby'){recent.lobby=performance.now();if(!welcomed&&!people){welcomed=true;cue('host',50);return}if(people===8)say(46);else if(!people)speak('host',10,5);return}
  if(p==='intro')say(50)
  if(p==='rules'){
   const teach=i=>cue(g,i,1,()=>{if(i<5&&rev===s.rev&&!touring&&!$('dialog'))teach(i+1)})
   teach(3)
  }
  if(p==='answer')s.pass?say(4):say(6,4)
  if(p==='reveal')cue(g,15,5,()=>{if(!s.index&&Math.random()<.8)react(pick('reveal',1,2)?(g==='draw'?7:1):2)})
  if(p==='vote'&&(!s.index||s.index%3===0))say(20,5)
  if(p==='results'){
   const votes=vals(r.votes?.[0]).map(v=>v.pick)
   const sum=vals(s.bonus).reduce((a,b)=>a+b,0)
   if(s.skipped){react(5);cue('host',48)}
   else if(g==='alibi'&&s.counts.yes+s.counts.no>0)say(s.counts.no>s.counts.yes?42:40,2)
   else if(g==='who'&&votes.length&&keys(r.votes).every(k=>vals(r.votes[k]).every(x=>x.pick===r.order[k])))say(42,2)
   else if(g==='who'&&votes.length&&vals(s.counts).every(n=>!n))say(40,2)
   else if(votes.length>=3&&new Set(votes).size===1)cue('host',38,2)
   else if(!sum&&!['who','alibi','print'].includes(g))say(42,2)
   else if(sum&&Math.random()<.3&&!['who','alibi'].includes(g))say(40,2)
   else say(25,5)
   if(!s.skipped){const showing=s.rev;setTimeout(()=>{if(rev===showing)react(sum?(Math.random()<.5?0:8):(Math.random()<.5?3:6))},760)}
  }
  if(p==='board'){if((g==='defend'&&s.round===1)||s.round%3===2)cue(g,52,1,()=>react(1));else say(30,5)}
  if(p==='winner'){
   const ids=ranking(r),tie=ids.filter(k=>(s.scores?.[k]||0)===(s.scores?.[ids[0]]||0)).length>1
   react(4);tie?say(38,2):(Math.random()<.65?say(53):say(35,3))
   const key='streak-'+(couch?localMatch:code),old=JSON.parse(sessionStorage.getItem(key)||'{}')
   if(old.rev!==rev){
    const wins=tie?0:old.id===ids[0]?old.wins+1:1
    sessionStorage.setItem(key,JSON.stringify({rev,id:ids[0],wins}))
    if(wins>1)setTimeout(()=>{if(rev===s.rev)speak('host',Math.min(43,39+wins))},3200)
   }
  }
 }
 setInterval(()=>{
  if(!data||couch||touring||$('dialog'))return
  const s=data.state,left=s.end-clock()
  if(s.phase==='lobby'&&performance.now()-(recent.lobby||0)>35000){recent.lobby=performance.now();speak('host',15,keys(data.online).length<3?5:3)}
  if(s.phase==='answer'&&left>23000&&!spare&&performance.now()-roundAt>16000&&!active&&progress(data)[0]<progress(data)[1]){
   spare=1
   if(!s.pass&&s.round%2)cue(s.game,51,1,()=>react(6));else speak(s.game,48,2)
  }
  if(s.phase==='answer'&&!clocked&&left<=10200&&left>9000&&progress(data)[0]<progress(data)[1]){
   clocked=true;speak(s.game,10,5)
  }
 },200)
 function settings(){
  const d=document.createElement('dialog')
  d.innerHTML='<button class="dismiss">×</button><h2>Sound booth</h2>'+['voice','music','crowd','fx'].map(k=>'<label class="slider">'+k+'<input type="range" min="0" max="100" value="'+(prefs[k]??50)+'" data-mix="'+k+'"></label>').join('')+'<label>Captions <input type="checkbox" '+(prefs.subs?'checked':'')+'></label><button id="testVoice">Audition</button> <button id="testCrowd">Audience</button>'
  document.body.append(d);d.showModal()
  d.oninput=e=>{let k=e.target.dataset.mix;if(k)prefs[k]=+e.target.value;else if(e.target.type==='checkbox')prefs.subs=e.target.checked;mix();music(themeId)}
  d.querySelector('.dismiss').onclick=()=>d.close();d.onclose=()=>d.remove()
  const bank=document.createElement('select'),cue=document.createElement('select')
  bank.setAttribute('aria-label','Choose voice');cue.setAttribute('aria-label','Choose line')
  for(const g of ['host','welcome',...liveGames])bank.add(new Option(g==='welcome'?'Opening monologue':g==='host'?'BOXJACK announcer':stars[liveGames.indexOf(g)]+' · '+games[g][0],g))
  bank.value=liveGames.includes(document.body.dataset.game)?document.body.dataset.game:liveGames[selected]
  bank.onchange=()=>cue.replaceChildren(...lines[bank.value].map((line,i)=>new Option((i+1)+' · '+line,i)))
  bank.onchange();$('#testVoice').before(bank,cue)
  const special=document.createElement('button')
  special.textContent='Judge Biscuit · Verdict'
  special.onclick=()=>{bank.value='defend';bank.onchange();cue.value='52';sync();speak('defend',52,1,true)}
  d.querySelector('h2').after(special)
  const status=document.createElement('p');status.className='scriptView'
  const sync=()=>{status.textContent=lines[bank.value][+cue.value]}
  bank.addEventListener('change',sync);cue.onchange=sync;sync();cue.after(status)
  const stop=document.createElement('button');stop.textContent='Stop';stop.onclick=()=>{silence();crowd.pause();fx.pause()};$('#testVoice').after(stop)
  if(muted()){const un=document.createElement('button');un.textContent='Unmute';un.onclick=()=>{localStorage.quiet='0';mix();music(themeId);un.remove();if($('.collection'))menu()};d.querySelector('h2').after(un)}
  $('#testVoice').onclick=()=>speak(bank.value,+cue.value,1,true)
  const response=document.createElement('select')
  response.setAttribute('aria-label','Choose audience reaction')
  ;['Cheers','Laughter','Gasp','Groan','Standing ovation','Scattered claps','Awkward laugh','Aww','Applause'].forEach((name,i)=>response.add(new Option(name,i)))
  $('#testCrowd').before(response)
  $('#testCrowd').onclick=()=>react(+response.value)
 }
 return {stage,music,speak,settings,react,silence,mix,prop,cue}
})()
