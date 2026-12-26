// Four audio buses. Speech timing and caption timing share one clock.
// All decoded clips use the same signal path, including music on iOS.
const booth=(()=>{
 let ctx,master,active,track,themeId=-1,ticket=0,rev=-1,phase='',oldOnline=0,hosted=false,welcomed=false,roundAt=0,spare=0,waiting=-1,clocked=false
 let nextCue,afterVoice,drainTimer,started=0,voiceEnd=0,trackTicket=0,accentUntil=0
 const cache=new Map(),playing=new Map(),pool={},recent={},buses={}
 const trim=[1,1.26,.82,1.20,.96,1.09,.93,.72,1.1,1.02,.85]
 const defaultsMix={voice:93,music:30,crowd:52,fx:56,subs:true}
 const prefs={...defaultsMix,...JSON.parse(localStorage.bjMix||'{}')}
 const muted=()=>localStorage.quiet==='1'
 lines.welcome=["Welcome to BOXJACK! Everybody take out your phones. Oh, look at that. Nobody had to move."]
 cuts.welcome=[[0,8]]
 const subtitle=document.createElement('output')
 subtitle.id='subtitle';subtitle.hidden=true;document.body.append(subtitle)
 const url=k=>typeof embedded!=='undefined'?embedded[k]:k==='pop'?'pop.mp3':'audio/'+k+'.mp3'
 function prime(){
  if(!ctx)try{
   ctx=new AudioContext()
   master=ctx.createDynamicsCompressor()
   for(let [k,value] of Object.entries({threshold:-5,knee:4,ratio:12,attack:.003,release:.18}))master[k].value=value
   master.connect(ctx.destination)
   for(let id of ['music','voice','crowd','fx']){
    const bus=buses[id]=ctx.createGain();bus.gain.value=0;bus.connect(master)
   }
   mix()
  }catch{ctx=null;return}
  if(ctx.state!=='running')ctx.resume().catch(()=>{})
 }
 function mix(){
  if(ctx){
   const speaking=active&&prefs.voice>0,winning=performance.now()<accentUntil
   const levels={voice:.0092,music:winning?.00065:speaking?.00165:.0056,crowd:speaking?.0034:.0065,fx:speaking?.0052:.0082}
   for(const k in buses){
    const a=buses[k].gain,goal=muted()?0:prefs[k]*levels[k]
    a.setTargetAtTime(goal,ctx.currentTime,muted()?.012:goal<a.value?.043:k==='music'?.22:.045)
   }
  }
  subtitle.hidden=!prefs.subs||!active
 }
 function clip(id){
  if(!cache.has(id)){
   if(cuts[id]){
    const big=[...cache.keys()].filter(k=>cuts[k])
    if(big.length>=2)cache.delete(big[0])
   }
   if(id.startsWith('Track'))for(const k of cache.keys())if(k.startsWith('Track'))cache.delete(k)
   cache.set(id,fetch(url(id)).then(r=>{if(!r.ok)throw Error('Missing sound');return r.arrayBuffer()}).then(data=>ctx.decodeAudioData(data)).catch(e=>{cache.delete(id);throw e}))
  }
  return cache.get(id)
 }
 function release(v,secs=.04){
  if(!v||!ctx)return
  if(!v.source){clearTimeout(v.timeout);return}
  let now=ctx.currentTime,a=v.gain.gain,level=a.value
  v.source.onended=null;a.cancelScheduledValues(now);a.setValueAtTime(level,now);a.linearRampToValueAtTime(0,now+secs)
  try{v.source.stop(now+secs+.005)}catch{}
 }
 function start(buffer,bus,level=1,offset=0,len=buffer.duration,loop=false,rate=1){
  const source=ctx.createBufferSource(),gain=ctx.createGain(),now=ctx.currentTime+.008
  source.buffer=buffer;source.loop=loop;source.playbackRate.value=rate
  source.connect(gain);gain.connect(buses[bus]);gain.gain.setValueAtTime(0,now)
  gain.gain.linearRampToValueAtTime(level,now+(loop?.55:.006))
  if(loop)source.start(now)
  else {
   const end=now+len/rate
   gain.gain.setValueAtTime(level,end-.013);gain.gain.linearRampToValueAtTime(0,end)
   source.start(now,offset,len)
  }
  return {source,gain,now}
 }
 async function music(id){
  themeId=id
  if(!ctx||id<0||track?.id===id){if(track?.id===id)trackTicket++;return}
  if(muted()||!prefs.music){trackTicket++;release(track,.09);track=null;return}
  const token=++trackTicket
  try{
   const buffer=await clip('Track'+id)
   if(token!==trackTicket||id!==themeId)return
   release(track,.57)
   track={...start(buffer,'music',trim[id],0,buffer.duration,true),id}
  }catch{}
 }
 function pick(g,i,n){
  const key=g+'-'+i+'-'+n
  if(!pool[key]?.length)pool[key]=shuffle(Array.from({length:n},(_,k)=>k+i))
  return pool[key].pop()
 }
 function silence(){
  clearTimeout(drainTimer);nextCue=null;afterVoice=null
  ticket++;voiceEnd=0;document.body.classList.remove('speaking')
  release(active);active=null;document.body.style.removeProperty('--talk');mix()
 }
 function finish(v){
  if(active!==v)return
  active=null;document.body.classList.remove('speaking');document.body.style.removeProperty('--talk');mix()
  drainTimer=setTimeout(()=>{const fn=nextCue||afterVoice;nextCue=null;afterVoice=null;if(fn)fn()},220)
 }
 async function speak(g,i,n=1,force=false){
  if(!ctx||(!prefs.subs&&(muted()||!prefs.voice)))return
  if((active||performance.now()<voiceEnd)&&!force)return
  if(force)silence()
  const idx=pick(g,i,n),token=++ticket
  if(!cuts[g]?.[idx])return
  const [from,end]=cuts[g][idx],len=end-from
  try{
   const buffer=muted()||!prefs.voice ? null : await clip(g)
   if(ticket!==token)return
   const v=active=buffer?start(buffer,'voice',1,from,len):{now:ctx.currentTime}
   started=performance.now()
   const pcm=buffer?.getChannelData(0)
   let last=0
   function animate(){
    if(active!==v)return
    const t=ctx.currentTime-v.now
    if(t-last>.044){
     let j=Math.floor((from+t)*buffer.sampleRate),power=0
     for(let k=j;k<j+1152;k+=8)power+=(pcm[k]||0)**2
     document.body.style.setProperty('--talk',Math.min(1,Math.sqrt(power/144)*5.2).toFixed(2));last=t
    }
    requestAnimationFrame(animate)
   }
   if(buffer&&!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(animate)
   const speaker=liveGames.includes(g)?stars[liveGames.indexOf(g)]:'BOXJACK'
   const name=document.createElement('b');name.textContent=speaker
   subtitle.replaceChildren(name,document.createTextNode(' '+lines[g][idx]))
   document.body.classList.add('speaking')
   mix();if(v.source)v.source.onended=()=>finish(v);else v.timeout=setTimeout(()=>finish(v),len*1000)
   voiceEnd=started+len*1000+210
  }catch{if(token===ticket&&force)warn('Unable to load this voice. Check the audio folder.')}
 }
 const requests={}
 async function play(id,lane,bus,level,rate=1){
  if(!ctx||muted()||!prefs[bus])return
  const n=requests[lane]=(requests[lane]||0)+1
  try{
   const buffer=await clip(id)
   if(n!==requests[lane]||muted())return
   release(playing.get(lane),.025)
   const v=start(buffer,bus,level,0,buffer.duration,false,rate)
   playing.set(lane,v)
   v.source.onended=()=>{if(playing.get(lane)===v)playing.delete(lane)}
  }catch{}
 }
 function react(i){play('Crowd'+i,'crowd','crowd',i===5?1.37:i===8?1.15:1)}
 function prop(g){play('Prop'+liveGames.indexOf(g),'prop','fx',.81)}
 function effect(id,rate=1){
  if(id==='prize'&&prefs.fx&&!muted()){accentUntil=performance.now()+2080;mix();setTimeout(mix,2100)}
  play(id,['tally','prize'].includes(id)?'sting':'click','fx',({pop:.45,slide:1.06,stamp:.85,prize:1.12,tally:.78,openbox:1.2})[id]||1,rate)
 }
 function stopFX(){
  for(const lane in requests)requests[lane]++
  for(const v of playing.values())release(v)
  playing.clear();accentUntil=0;mix()
 }
 function cue(g,i,n=1,callback){
  const play=()=>{afterVoice=callback||null;voiceEnd=0;speak(g,i,n)}
  if(active)nextCue=play
  else{clearTimeout(drainTimer);nextCue=null;play()}
 }
 function opening(e){
  prime()
  if(themeId>=0&&themeId!==track?.id)music(themeId)
  if(hosted||e.target.closest?.('[data-cmd=mix],[data-cmd=sound],dialog'))return
  hosted=true
  if(!data&&document.body.dataset.phase==='menu'&&!muted())speak('host',shelfOnline()?0:3,shelfOnline()?10:5)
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
  const changed=phase!==p
  oldOnline=people;rev=s.rev;phase=p;clocked=false
  if(changed&&p==='board')effect('tally')
  if(changed&&p==='winner')effect('prize')
  if(changed&&p==='menu'){silence();stopFX()}
  if(p==='lobby'&&!changed)return
  // Finish the sentence already on air. Drop stale requests, keeping only the newest phase.
  clearTimeout(drainTimer);ticket++;nextCue=null;afterVoice=null
  if(!active)voiceEnd=0
  if(active&&(p==='intro'||p==='winner'||(couch&&p==='answer'&&performance.now()-started<300)))silence()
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
  if(p==='reveal')cue(g,15,5,()=>{if(!s.index&&Math.random()<.8)react(pick('reveal',0,2)?(g==='draw'?7:1):2)})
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
   if(!s.skipped){const showing=s.rev;setTimeout(()=>{if(data&&phase==='results'&&rev===showing)react(sum?(Math.random()<.5?0:8):(Math.random()<.5?3:6))},760)}
  }
  if(p==='board'){if((g==='defend'&&s.round===1)||s.round%3===2)cue(g,52,1,()=>react(1));else say(30,5)}
  if(p==='winner'){
   const ids=ranking(r),tie=ids.filter(k=>(s.scores?.[k]||0)===(s.scores?.[ids[0]]||0)).length>1
   const stamp=rev
   setTimeout(()=>{if(data&&rev===stamp&&phase==='winner')react(4)},530)
   setTimeout(()=>{if(data&&rev===stamp&&phase==='winner')tie?say(38,2):(Math.random()<.65?say(53):say(35,3))},1220)
   const key='streak-'+(couch?localMatch:code),old=JSON.parse(sessionStorage.getItem(key)||'{}')
   if(old.rev!==rev){
    const wins=tie?0:old.id===ids[0]?old.wins+1:1
    sessionStorage.setItem(key,JSON.stringify({rev,id:ids[0],wins}))
    if(wins>1)setTimeout(()=>{if(data&&phase==='winner'&&rev===stamp)speak('host',Math.min(43,39+wins))},3200)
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
  if($('dialog'))return
  const d=document.createElement('dialog');d.className='booth'
  d.setAttribute('aria-label','Sound booth')
  d.innerHTML='<button class="dismiss" aria-label="Close">×</button><h2>Sound booth</h2><div class="desk"><div class="levels"><small>Master mix</small><div class="presets"></div>'+
   Object.entries({voice:'Voices',music:'Music',crowd:'Audience',fx:'Effects'}).map(([k,title])=>'<label class="slider"><span>'+title+'</span><output></output><input type="range" min="0" max="100" data-mix="'+k+'"></label>').join('')+
   '<label class="captions"><input type="checkbox" '+(prefs.subs?'checked':'')+'> Captions</label><button id="muteDesk"></button></div><div class="listen"><div class="micArt"></div><div class="audition"><select aria-label="Choose voice"></select><select aria-label="Choose line"></select></div><p class="scriptView"></p><div class="playRow"><button id="testVoice">Play line</button><button id="testStop">Stop</button></div><div class="playRow"><select aria-label="Choose audience reaction"></select><button id="testCrowd">Listen</button></div><button id="verdict">Judge Biscuit · Verdict</button></div></div>'
  document.body.append(d)
  const [bank,line,response]=d.querySelectorAll('select')
  const profiles={Balanced:defaultsMix,Dialogue:{voice:100,music:14,crowd:25,fx:33},Party:{voice:96,music:46,crowd:76,fx:70}}
  const render=()=>{
   d.querySelectorAll('[data-mix]').forEach(x=>{x.value=prefs[x.dataset.mix];x.previousElementSibling.textContent=x.value+'%'})
   d.querySelectorAll('[data-preset]').forEach(b=>b.setAttribute('aria-pressed',['voice','music','crowd','fx'].every(k=>profiles[b.dataset.preset][k]===prefs[k])))
   $('#muteDesk').textContent=muted()?'Unmute':'Mute all'
  }
  const update=()=>{localStorage.bjMix=JSON.stringify(prefs);render();mix();music(themeId)}
  for(const [name,s] of Object.entries(profiles)){
   const b=document.createElement('button');b.textContent=name;b.dataset.preset=name;d.querySelector('.presets').append(b)
   b.onclick=()=>{for(const k of ['voice','music','crowd','fx'])prefs[k]=s[k];update()}
  }
  d.oninput=e=>{let k=e.target.dataset.mix;if(k)prefs[k]=+e.target.value;else if(e.target.type==='checkbox')prefs.subs=e.target.checked;else return;update()}
  const mute=()=>{localStorage.quiet=muted()?'0':'1';update();if($('.collection'))menu()}
  $('#muteDesk').onclick=mute
  for(const g of ['host','welcome',...liveGames])bank.add(new Option(g==='welcome'?'Opening monologue':g==='host'?'BOXJACK announcer':stars[liveGames.indexOf(g)]+' · '+games[g][0],g))
  bank.value=liveGames.includes(document.body.dataset.game)?document.body.dataset.game:liveGames[selected]
  const sync=()=>{d.querySelector('.scriptView').textContent=lines[bank.value][+line.value]}
  bank.onchange=()=>{
   line.replaceChildren(...lines[bank.value].map((v,i)=>new Option((i+1)+' · '+v,i)))
   const g=bank.value
   d.querySelector('.micArt').innerHTML=liveGames.includes(g)?art(g):shelfLogo()
   sync()
  }
  line.onchange=sync;bank.onchange()
  const preview=()=>{if(muted())mute();speak(bank.value,+line.value,1,true)}
  $('#verdict').onclick=()=>{bank.value='defend';bank.onchange();line.value='52';sync();preview()}
  $('#testVoice').onclick=preview
  $('#testStop').onclick=()=>{silence();stopFX()}
  ;['Cheers','Laughter','Gasp','Groan','Standing ovation','Scattered claps','Awkward laugh','Aww','Applause'].forEach((name,i)=>response.add(new Option(name,i)))
  $('#testCrowd').onclick=()=>{if(muted())mute();react(+response.value)}
  d.querySelector('.dismiss').onclick=()=>d.close();d.onclose=()=>{silence();stopFX();d.remove()}
  render();d.showModal()
 }
 return {stage,music,speak,settings,react,silence,mix,prop,cue,effect,stopFX}
})()
