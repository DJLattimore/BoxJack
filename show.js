// A different die-cut seal on each box and matching winner medal.
const marks={
 who:'M16 52V29C16 7 48 7 48 29V52L40 46 33 52 24 46ZM26 26v6m12-6v6M29 38q3 5 6 0',
 alibi:'M43 27a16 16 0 1 1-32 0 16 16 0 0 1 32 0M39 39l14 14M17 27q9-13 20 0-11 12-20 0ZM27 25v4',
 pitch:'M11 24h11l24-11v35L22 37H11ZM22 24v13M16 38l4 13h8l-4-12M52 24l3-3m-3 9h5m-5 6 3 3',
 defend:'M17 51h28M12 56h38M16 16l11-7 14 21-12 8ZM26 11l6-4 14 21-5 3M17 15l-6 4 14 21 5-3M36 21l18 21-5 4-17-20',
 sponsor:'M11 28c-4-17 14-20 21-8 10-13 25-5 21 9-2 8-15 17-21 22C26 46 13 36 11 28ZM8 32h15l4-6 6 13 5-9 4 2h14',
 expert:'M21 10h22m-17 1v15L12 48q-2 5 4 5h32q6 0 4-5L38 26V11M20 36q7 4 12 0t12 0M30 44h.1m7 3h.1m-6-17h.1',
 draw:'M13 52c5-8-2-14 10-18l8 8c-3 9-12 10-18 10ZM24 33l22-21c5-5 10-1 6 4L31 41Zm7-6 6 6M15 18h10m-5-5v10M42 46h10m-5-5v10',
 print:'M39 48v6H14V11h24l6 7M34 11v10h10M21 25h8m-8 8h6m4 13 2-9 17-17 6 6-17 17-8 3Zm13-19 6 6M21 47h4',
 scene:'M12 28h42v24H12ZM10 18l40-10 2 9-40 11ZM20 16l6 7m8-11 6 7M28 34l10 6-10 6Z',
 time:'M16 10h32m-32 44h32M20 10c0 15 2 14 12 22-12 7-12 12-12 22M44 10c0 15-2 14-12 22 12 7 12 12 12 22M24 23h16M23 49l9-8 10 8Z'
}
function seal(g,gold=false){
 const i=liveGames.indexOf(g),[dark,base,pop]=jacketInk[i]
 return '<svg class="seal" aria-hidden="true" viewBox="0 0 86 90">'+dot(43,47,40,'#130e2c')+dot(43,42,40,'#181029')+dot(43,41,36,gold?'#ffce45':base)+pen('M9 39A34 34 0 0 1 71 21L16 65Q7 56 9 39','#fff4')+dot(43,42,31,gold?'#fff3af':pop)+dot(43,42,28,gold?'#65313a':'#1f1639')+
 '<g transform="translate(14 13) scale(.9)" stroke-linecap="round" stroke-linejoin="round">'+pen(marks[g],'none',gold?'#ffdc66':pop,4)+'</g>'+twinkle(16,16,.85,'#fffcd9',8)+twinkle(72,62,.53,'#fffcd9',-5)+'</svg>'
}
const how={
 who:['Write|Give a secret answer. Try to sound like someone else.','Guess|Match each answer to the friend who wrote it.','Score|200 per correct guess. Fool someone for 100.'],
 alibi:['Pair up|Two suspects answer four questions separately.','Investigate|Everyone else compares the stories and votes. Ties favor the suspects.','Score|Each YES gives both suspects 100. If NO wins, NO voters earn 200.'],
 pitch:['Invent|Turn three random words into a product.','Sell it|Write a name, a description and a slogan. Vote for another pitch.','Score|100 per vote. Each top seller gets a 300 bonus.'],
 defend:['Get your brief|You’re assigned a side. Make the strongest argument you can.','Vote|Back another player’s argument, even if they opposed you.','Score|100 per vote, plus 100 to each speaker on the winning side.'],
 sponsor:['Hide the ad|Slip your secret word into a short story.','Spot the sponsor|Guess which word each writer got paid to use.','Score|200 per ad you spot and 100 for each reader you fool.'],
 expert:['Bluff|Invent a believable definition for a real term.','Find the truth|Only one definition in the lineup is real. Pick it.','Score|Find the truth for 200. Earn 100 per player you fool.'],
 draw:['Start|Sketch the prompt in purple. Leave some room.','Finish|Add the finishing touches to another player’s work in pink.','Vote|Both artists earn 100 per vote. Rate 1–3 stars if there’s only one option.'],
 print:['Offer|Write a tempting deal and a secret catch.','Predict|Will most players sign before the catch comes out? Ties count as a pass.','Score|100 per signature and 200 for predicting the outcome.'],
 scene:['Set the scene|Write the first line of a movie.','Make it land|Finish someone else’s scene. Vote for your favorite.','Score|100 for the opener and 200 for the closer per vote. Rate 1–3 stars with one option.'],
 time:['Change history|Rewrite one event in the past.','Jump forward|Predict the headline 100 years later. Vote for the worst future.','Score|Both writers earn 150 per vote. With one option, give 1–3 stars.']
}
function tips(g){
 return '<div class="howSteps">'+how[g].map((item,i)=>{let [title,line]=item.split('|');return '<div class="howStep"><b>'+num(i)+'</b><h2>'+title+'</h2><p>'+line+'</p></div>'}).join('')+'</div>'
}
function shine(g){
 const [ink,base,foil]=jacketInk[liveGames.indexOf(g)]
 for(let [k,v] of Object.entries({caseInk:ink,foil,tint:base}))document.body.style.setProperty('--'+k,v)
}
function liveShelf(el){
 const still=matchMedia('(prefers-reduced-motion: reduce)')
 const move=(x,y)=>{
  el.style.setProperty('--yaw',x.toFixed(2)+'deg')
  el.style.setProperty('--pitch',(y*-1).toFixed(2)+'deg')
  el.style.setProperty('--spec',(53+3*x).toFixed(1)+'%')
 }
 el.addEventListener('pointermove',e=>{
  if(still.matches||e.pointerType!=='mouse'||e.buttons)return
  const r=el.getBoundingClientRect()
  move(6*((e.clientX-r.left)/r.width-.5),4*((e.clientY-r.top)/r.height-.5))
 })
 el.addEventListener('pointerleave',()=>move(0,0))
}
function dressStage(r,fresh){
 const s=r.state,g=s.game,p=s.phase,t=$('.stage')
 if(!t||p==='menu')return
 const label=main.querySelector('nav strong')
 if(label){label.classList.add('showID');label.insertAdjacentHTML('afterbegin',seal(g))}
 if(p==='rules'){
  t.querySelector('.presenter')?.remove()
  t.querySelector(':scope>section')?.remove()
  t.querySelector('h1')?.insertAdjacentHTML('beforebegin','<div class="coach">'+art(g)+'</div>')
  t.querySelector('footer')?.insertAdjacentHTML('beforebegin',tips(g))
 }
 if(p==='winner'){
  const mark=t.querySelector('.prizeIcon')
  if(mark)mark.innerHTML='<div class="laurel">'+seal(g,true)+'</div>'
  const top=ranking(r)[0],best=s.scores?.[top]||0
  const scores=t.querySelector('.runners')
  if(scores)scores.innerHTML=ranking(r).filter(k=>(s.scores?.[k]||0)<best).map(k=>'<span>'+person(r.players[k])+' <b>'+(s.scores?.[k]||0)+'</b></span>').join('')
 }
 if(p==='lobby'&&couch){
  t.querySelector('.presenter')?.remove()
  const ticket=t.querySelector('.ticket')
  ticket.innerHTML='<small>'+sets[g][0]+'</small>'+art(g)+'<h2>'+games[g][0]+'</h2><p>Hosted by '+stars[liveGames.indexOf(g)]+'</p>'
 }
 if(p==='lobby')t.querySelector('.party')?.insertAdjacentHTML('afterbegin','<small class="modeName">'+(couch?'Pass & play':'Phone room')+'</small>')
 if(p==='results'&&g==='pitch'){
  const entries=Array.from(t.querySelectorAll(':scope>section'))
  if(entries.length){const list=document.createElement('div');list.className='list';entries[0].before(list);list.append(...entries)}
 }
 if(['results','reveal','vote'].includes(p)){
  const box=t.querySelector('.list'),n=box?.children.length
  if(n){box.dataset.amount=n;box.classList.toggle('many',n>=5);box.classList.toggle('trio',n===3||n>=5)}
  if(p==='results'&&n>1)t.querySelector('footer').insertAdjacentHTML('afterbegin',btn('showcase','Spotlight'))
 }
 if(p==='board')t.classList.toggle('fullTable',keys(r.players).length>=6)
 if(fresh&&['board','winner','intro','reveal'].includes(p)&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  const flash=document.createElement('div')
  flash.className='starPop';flash.setAttribute('aria-hidden','true')
  flash.innerHTML=paintN(14,k=>'<i style="--angle:'+(k*360/14)+'deg;--n:'+(k%4)+'"></i>')
  t.append(flash);setTimeout(()=>flash.remove(),1700)
 }
}
function turnDots(done,total){return '<div aria-hidden="true" class="pips">'+paintN(total,i=>'<i class="'+(i<done?'done':i===done?'now':'')+'"></i>')+'</div>'}
// Keep tablet and phone layouts at their natural type size. A short TV
// viewport can use the last bit of vertical space underneath the scoreboard.
function fitStage(){
 const scope=$('main .stage:not(.tour)') || $('main .passArea')
 if(!scope||document.body.classList.contains('join'))return
 scope.style.zoom=''
 if(innerWidth<990||innerHeight<585||!CSS.supports('zoom','1'))return
 if(!['board','winner','answer','vote','results','reveal','rules','lobby'].includes(document.body.dataset.phase))return
 if(scope.querySelector('#sketch, input, select'))return
 const box=scope.getBoundingClientRect(),available=innerHeight-box.top-77
 const ratio=available/box.height
 if(ratio<.993&&ratio>.82)scope.style.zoom=ratio.toFixed(3)
}
addEventListener('resize',fitStage)
