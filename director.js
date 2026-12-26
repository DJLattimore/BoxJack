let touring=false,swapped=false,rollTimer,viewIndex=0
const jobs={
 who:['Whisper a secret','Who wrote it?','Manifestations','Spirit check'],
 alibi:['Witness statements','Deliver a verdict','Evidence board','Verdict'],
 pitch:['Design your product','Fund a pitch','Commercial break','Sales report'],
 defend:['Opening arguments','Jury ballot','Court exhibits','Ruling'],
 sponsor:['Post a story','Spot the ad','Live feed','Paid partnerships'],
 expert:['Submit a theory','Find the truth','Lab samples','Peer review'],
 draw:['Start a sketch','Critic’s pick','Exhibition','Gallery awards'],
 print:['Draft a deal','Sign or pass','Offers','Hidden clauses'],
 scene:['Write the opener','Cast your ballot','Premiere','Film awards'],
 time:['Alter history','Choose the worst','Alternate realities','Fallout']
}
function bust(g){return '<div class="presenter">'+art(g)+'<span>'+stars[liveGames.indexOf(g)]+'</span><b class="facefx"></b></div>'}
function openingTitle(g){
 return '<div class="credits"><div class="introprop">'+art(g)+'</div><small>'+sets[g][7]+'</small><h1>'+games[g][0]+'</h1><span>With '+stars[liveGames.indexOf(g)]+'</span></div>'
}
function roomProps(){
 return '<div class="studioTV"><div>BOX<span>JACK</span></div><small>THE KNOCK OFF EDITION</small></div><div class="leftToy">'+btn('record','◉')+'</div><div class="rightToy">'+btn('snack','✦')+'</div><div class="decor">'+cabinet.unlocked.map(g=>art(g)).join('')+'</div>'
}
function flip(){
 swapped=!swapped;booth.effect('slide',.9)
 const b=$('.case[data-current=true]')
 if(!b)return
 b.classList.toggle('reverse',swapped)
 $('#flip').innerHTML=pict('flip')+(swapped?'Front':'Flip box')
 if(swapped)booth.speak(liveGames[selected],3,1,true)
}
function resetFlip(){
 swapped=false
 document.querySelectorAll('.reverse').forEach(el=>el.classList.remove('reverse'))
}
async function unbox(g){
 resetFlip();booth.effect('openbox')
 const box=$('.case[data-current=true]')
 if(!box||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const tray=document.createElement('div')
 tray.className='unboxing';tray.style.setProperty('--cover',games[g][2]);tray.style.setProperty('--hot',jacketInk[liveGames.indexOf(g)][2])
 tray.innerHTML='<div class="tray">'+art(g)+box.querySelector('.lid').outerHTML+'</div>'
 document.body.append(tray);booth.music(liveGames.indexOf(g))
 await new Promise(ok=>setTimeout(ok,1300))
 tray.remove()
}
function tour(g){
 touring=true;world(g);theme(g)
 document.body.dataset.game=g;document.body.dataset.phase='intro';booth.music(liveGames.indexOf(g))
 main.innerHTML='<nav><strong>STUDIO TOUR</strong>'+btn('endtour','Back to shelf')+'</nav><div class="stage">'+openingTitle(g)+'<footer>'+btn('demo','Skip intro')+'</footer></div>'
 booth.speak(g,50,1,true)
 clearTimeout(rollTimer);rollTimer=setTimeout(()=>{if(touring)demo()},Math.max(6200,(cuts[g][50][1]-cuts[g][50][0])*1000+550))
}
function demo(){
 clearTimeout(rollTimer)
 const g=liveGames[selected],s=sets[g]
 document.body.dataset.phase='rules'
 main.innerHTML='<nav><strong>'+s[0]+'</strong><div>'+btn('mix','Sound')+btn('endtour','Shelf')+'</div></nav><div class="stage tour">'+bust(g)+'<h1>'+games[g][0]+'</h1>'+panel('<small>'+s[1]+'</small><p>'+games[g][3]+'</p><div class="castrow">'+colors.map((c,i)=>crew(i,g)).join('')+'</div>')+'<footer>'+btn('sample','Host banter')+btn('audience','Audience')+btn('nexttour','Next studio →')+'</footer></div>'
 booth.cue(g,3)
}
function localAction(cmd){
 if(cmd==='mix'){booth.settings();return true}
 if(cmd==='locker'){collection();return true}
 if(cmd==='flip'){flip();return true}
 if(cmd==='record'||cmd==='snack'){booth.speak('host',cmd==='record'?47:46,1,true);booth.react(1);confetti();return true}
 if(cmd==='endtour'){clearTimeout(rollTimer);touring=false;booth.silence();menu();return true}
 if(cmd==='demo'){demo();return true}
 if(cmd==='sample'){booth.speak(liveGames[selected],50,4,true);return true}
 if(cmd==='audience'){booth.react(viewIndex++%9);return true}
 if(cmd==='nexttour'){selected=(selected+1)%10;tour(liveGames[selected]);return true}
 return false
}
function stageLife(r,fresh){
 const s=r.state,p=s.phase,g=s.game
 if(p==='menu')return
 const stage=$('.stage')
 if(!stage)return
 const ix=['answer','vote','reveal','results'].indexOf(p)
 if(ix>=0)stage.insertAdjacentHTML('afterbegin','<div class="clue">'+(s.pass&&p==='answer'?'Second pass':jobs[g][ix])+'</div>')
 if(p==='board'||p==='winner')stage.querySelector('h1').textContent=p==='board'?sets[g][3]:stage.querySelector('h1').textContent
 if(!['intro','countdown'].includes(p))stage.insertAdjacentHTML('beforeend',bust(g))
 if(p==='results'&&g==='print'&&!s.skipped)stage.querySelectorAll('.list section').forEach((e,i)=>{
  let y=vals(r.votes?.[i]).filter(v=>v.pick==='yes').length
  e.insertAdjacentHTML('beforeend','<div class="stamp">'+(y*2>keys(r.votes?.[i]).length?'SIGNED':'PASSED')+'</div>')
 })
 if(p==='board'&&fresh){
  const order=ranking(r),prev=order.slice().sort((a,b)=>(s.scores?.[b]||0)-(s.bonus?.[b]||0)-(s.scores?.[a]||0)+(s.bonus?.[a]||0))
  stage.querySelectorAll('.rank').forEach((el,i)=>{
   const offset=prev.indexOf(order[i])-i
   el.style.setProperty('--dy',(offset*(el.offsetHeight+10))+'px')
   el.classList.add('climb')
   const score=el.querySelector('strong'),end=Number(score.textContent),delta=s.bonus?.[order[i]]||0
   if(delta&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    let t=performance.now()
    function count(now){let f=Math.min(1,(now-t)/1300);score.textContent=Math.round(end-delta*(1-f));if(f<1)requestAnimationFrame(count)}
    requestAnimationFrame(count)
   }
  })
 }
 if(p==='winner'){
  const ids=ranking(r),high=s.scores?.[ids[0]]||0
  const rest=ids.filter(id=>(s.scores?.[id]||0)<high)
  stage.querySelector('section').insertAdjacentHTML('afterbegin','<div class="prizeIcon">'+['✦','★','◆','⚖','♥','⚗','✿','§','★','∞'][liveGames.indexOf(g)]+'</div>')
  if(rest.length)stage.querySelector('section').insertAdjacentHTML('afterend','<div class="runners">'+rest.map(id=>person(r.players[id])).join('')+'</div>')
 }
}
let padTime=0
setInterval(()=>{
 if(!$('.collection')||$('dialog')||!navigator.getGamepads||performance.now()-padTime<290)return
 const pad=Array.from(navigator.getGamepads()).find(Boolean)
 if(!pad)return
 const press=n=>pad.buttons[n]?.pressed
 const cmd=press(14)||pad.axes[0]<-.6?'prev':press(15)||pad.axes[0]>.6?'after':press(2)?'flip':press(3)?'tour':press(0)?liveGames[selected]:null
 if(cmd){padTime=performance.now();act(cmd)}
},100)
document.addEventListener('keydown',e=>{
 if(!$('dialog')&&$('.collection')&&!e.repeat&&!busy&&!e.altKey&&!e.ctrlKey&&!e.metaKey){
  if(e.key==='Enter'&&e.target===document.body)act(liveGames[selected])
  if(e.key.toLowerCase()==='f')flip()
  if(e.key.toLowerCase()==='t')act('tour')
 }
})
setInterval(()=>{
 const p=document.querySelector('.presenter')
 if(!p)return
 let left=(data?.state.end-clock())/1000
 p.classList.toggle('rush',left>0&&left<9)
 p.classList.toggle('nap',performance.now()-lastTouch>45000&&['rules','lobby','board'].includes(document.body.dataset.phase))
},500)
let lastTouch=performance.now()
window.addEventListener('pointerdown',()=>lastTouch=performance.now())
