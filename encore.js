// Each studio has its own recurring motif, round copy and score language.
const episodes={
 who:['THE MEDIUM','Spirit of the round','Who’s behind the sheet?','Write a secret','Anonymous until the reveal.','✦','The walls can talk. They’re asking for a lawyer.|A suspicious note inside a fortune cookie|The most unsettling thing your pet could text you|A secret your reflection has been keeping|An awful thing to whisper in a library|What does a ghost keep in its wallet?|What was written on the back of your birth certificate?|A name for a band consisting entirely of dentists|The first sentence of your unauthorized biography|Something you should never say over the airplane intercom|The worst way to start a wedding toast|The least helpful superhero catchphrase'],
 alibi:['CASE FILE','Lead detective','Cross-examination','Remember every detail','Compare your answers on the big screen.','◎','Somebody stole the entire drive-through window.|The zoo gift shop is selling real penguins.|The school bell now screams your name.|A parade of empty shopping carts shut down the highway.|The city fountain was filled with hot chocolate.|Someone signed the mayor up for a talent show.|A giant inflatable duck is blocking the runway.|A raccoon was sworn in as principal.|Someone put a water slide in the courthouse.|The amusement park is missing its entire roller coaster.|Someone replaced the fish at the aquarium with socks.|The museum’s most famous portrait now has bangs.'],
 pitch:['LIVE DEMO','Top seller','The sales report','Build a product','Sell the idea in one sentence.','★','Hammock|Spork|Quicksand|Tuba|Blizzard|Bagel|Bubblewrap|Megaphone|Jellyfish|Castle|Karaoke|Hologram|Tadpole|Poncho|Satellite|Flamingo|Apron|Hiccup|Confetti|Caboose|Umbrella|Lawnmower|Tourist|Zipper'],
 defend:['THE MOTION','Counsel of the hour','The verdict','Win the jury','Check whether you’re for or against.','§','Make every elevator a karaoke booth|Give the moon a mandatory bedtime|All birthdays must have a halftime show|The person who cooks should pick the music|Every town needs a rival town|The oldest sibling should pay rent to the youngest|Every lie must be followed by jazz hands|Make competitive napping a school sport|Snacks belong in every exam room|Babies should name themselves|Every shopping cart needs a horn|All pets deserve a human lawyer'],
 sponsor:['BRAND BRIEF','Brand favorite','Ad break','Slip in the word','Make the ad sound like part of the story.','♥','Announce a surprise inheritance|Explain your suspicious search history|Leave a voicemail for your future self|Narrate a dramatic sports injury|Write a speech for a very small mayor|Explain why the zoo is closed|Break up with a theme park mascot|Post a one-star review of the ocean|Pitch a change to the school dress code|Explain your latest tattoo|Reveal your secret identity|Leave a note on a stranger’s windshield'],
 expert:['SPECIMEN','Head researcher','Lab findings','Make up a definition','One answer in the lineup will be real.','+','Pangram|Palindrome|Oxymoron|Anagram|Acrostic|Homophone|Portmanteau|Spoonerism|Onomatopoeia|Alliteration|Hyperbole|Ambigram'],
 draw:['ART BRIEF','Artist in residence','Gallery opening','Pass the pen','Two colors. One shared masterpiece.','✶','Draw a very nervous birthday cake|Give a snail a side job|A castle designed by a cat|Draw a fashionable swamp creature|Design the world’s tiniest theme park|Draw a band of angry fruit|A vacation destination for ghosts|Invent a breakfast machine|Design a new moon with terrible features|A jellyfish attends prom|Give a fish a superhero identity|An alien tries to blend in'],
 print:['CONFIDENTIAL','Deal maker','The hidden clauses','Draft a deal','Only the offer is public before signing.','✒','A key to every door|The last ticket to Mars|A week without gravity|Never having to clean again|Your own personal dinosaur|A ten-minute rewind button|A lifetime of free flights|A talking mirror|A fridge that grants wishes|A perfect memory|Your own professional sports team|Instant fluency in every language'],
 scene:['ON LOCATION','Breakout star','Closing credits','Pass the script','One line to set it up. One to bring it home.','▶','A pirate asks for directions at a gas station|Graduation day at villain school|An astronaut finds a doorbell on Mars|A clown gets audited|A snowman on a first date|Two spies order the exact same lunch|A dragon goes to the dentist|The world’s fastest elevator breaks down|A genie tries to return a lamp|A superhero calls technical support|A detective interviews a very suspicious dog|An opera singer robs a library'],
 time:['POINT OF DIVERGENCE','Time keeper','Ripple effects','Break history','A second player reports the consequences.','∞','The very first sandwich|The debut of television|The first time someone invented a chair|The first map of the world|The invention of the alarm clock|The first weather forecast|The opening of the first zoo|The first email|The invention of shoes|The first concert|The very first selfie|The invention of the refrigerator']
}
const definitions=['A sentence using every letter of an alphabet','A sequence that reads the same forward and backward','A phrase combining contradictory terms','A rearrangement of the letters of a word or phrase','A text whose initial letters spell a message','A word that sounds like another word with a different meaning','A word blending parts of two or more words','An accidental swap of sounds between words','The use of words that imitate sounds','Repetition of initial sounds in nearby words','Deliberate exaggeration for effect','A design readable from more than one orientation']
for(const [g,e] of Object.entries(episodes)){
 const extra=e[6].split('|')
 extra.forEach((q,i)=>{if(!bank[g].includes(q)){bank[g].push(q);if(g==='expert')truths.push(definitions[i])}})
}
evidence.push(['What did you order?','How did you pay?','Who served you?','What did you forget?'],['What was the weather?','What did you wear?','Where did you take shelter?','Who picked you up?'],['Where was the party?','Who invited you?','What song was playing?','Why did you leave early?'])
const cueCards=['A little mystery goes a long way.','The details make the case.','Every idea deserves a price tag.','No objections until the reveal.','Look casual.','Trust the data. Mostly.','There are no wrong lines.','Keep that catch under wraps.','Wait for the close-up.','The future can wait.']
function standingsKey(){return 'marquee-'+(couch?localMatch:code)}
function standings(){
 return JSON.parse(sessionStorage.getItem(standingsKey())||'{"count":0,"totals":{},"wins":{},"events":[],"done":[]}')
}
function rememberMatch(r){
 const m=standings(),s=r.state
 if(m.done.includes(s.rev))return m
 const ids=ranking(r),win=ids.filter(k=>(s.scores?.[ids[0]]||0)===(s.scores?.[k]||0))
 m.done.push(s.rev);m.count++
 for(const k of ids){m.totals[k]=(m.totals[k]||0)+(s.scores?.[k]||0);if(win.includes(k))m.wins[k]=(m.wins[k]||0)+1}
 m.events.unshift({g:s.game,names:win.map(k=>r.players[k].name).join(' + '),score:s.scores?.[ids[0]]||0})
 m.events.length=Math.min(m.events.length,10)
 sessionStorage.setItem(standingsKey(),JSON.stringify(m));return m
}
function recap(){
 const m=standings(),d=document.createElement('dialog')
 d.className='night'
 d.innerHTML='<button class="dismiss" aria-label="Close">×</button><small>PARTY RECORD · '+m.count+' MATCHES</small><h2>Game night</h2>'+keys(data.players).sort((a,b)=>(m.wins[b]||0)-(m.wins[a]||0)||(m.totals[b]||0)-(m.totals[a]||0)).map(k=>'<div class="nightRow">'+person(data.players[k])+'<span>'+(m.wins[k]||0)+' wins · '+(m.totals[k]||0)+' pts</span></div>').join('')+m.events.map(e=>'<div class="nightRow">'+art(e.g)+'<div>'+games[e.g][0]+'<br><small>'+esc(e.names)+' · '+e.score+'</small></div></div>').join('')+'<p>Wins first, then total points. Tied champions share a win.</p>'
 document.body.append(d);d.showModal();d.querySelector('.dismiss').onclick=()=>d.close();d.onclose=()=>d.remove()
}
function encoreAction(cmd){
 if(cmd==='recap'){recap();return true}
 if(cmd==='shuffleNight'&&data?.state.phase==='winner'){
  const played=standings().events.map(e=>e.g)
  let options=liveGames.filter(g=>!played.includes(g))
  if(!options.length)options=liveGames.filter(g=>g!==data.state.game)
  selected=liveGames.indexOf(shuffle(options)[0])
  act('menu');return true
 }
 if(cmd==='help'){spotlight(data.state.game);return true}
 if(cmd==='showcase'){
  const cards=[...document.querySelectorAll('.stage .list section,.stage .duo section')]
  if(!cards.length)return true
  let i=0
  const d=document.createElement('dialog')
  d.className='showcase';d.innerHTML='<button class="dismiss" aria-label="Close">×</button><small></small><div class="list"></div><footer><button id="backCard">‹</button><button id="cardNext">Next →</button></footer>'
  const draw=()=>{d.querySelector('small').textContent='ENTRY '+(i+1)+' / '+cards.length;d.querySelector('.list').replaceChildren(cards[i].cloneNode(true));d.querySelector('#backCard').disabled=!i;d.querySelector('#cardNext').textContent=i===cards.length-1?'All entries':'Next →'}
  d.querySelector('.dismiss').onclick=()=>d.close()
  d.querySelector('#backCard').onclick=()=>{if(i)i--;draw()}
  d.querySelector('#cardNext').onclick=()=>{if(++i===cards.length)d.close();else{draw();pop(1.18)}}
  d.onclose=()=>d.remove();document.body.append(d);draw();d.showModal();return true
 }
 return false
}
function polishStage(r,fresh){
 const s=r.state,p=s.phase,g=s.game,t=$('.stage'),e=episodes[g],i=liveGames.indexOf(g)
 if(!t)return
 if(fresh&&$('.showcase'))$('.showcase').close()
 const foot=t.querySelector('footer')
 if(p==='rules')t.querySelector('h1')?.insertAdjacentHTML('beforebegin','<div class="studioTag">'+e[5]+' &nbsp; '+sets[g][0]+' &nbsp; '+e[5]+'</div>')
 if(p==='answer'){
  const question=t.querySelector('h2')
  if(question){
   const holder=document.createElement('div');holder.className='promptProp'
   question.before(holder);holder.innerHTML='<small>'+e[0]+' &nbsp;/&nbsp; '+num(s.round)+'</small>'
   holder.append(question)
   if(g==='pitch')question.innerHTML=s.prompt.split(' • ').map(x=>'<span class="wordChip">'+esc(x)+'</span>').join('')
   holder.insertAdjacentHTML('beforeend','<div>'+e[4]+'</div>')
  }
  const faces=keys(s.active).filter(id=>eligible(r,id)).map(id=>'<div class="attendee '+(r.answers?.[id]?'answered':'')+'">'+person(r.players[id])+'<b>'+(r.answers?.[id]?'✓':'…')+'</b></div>').join('')
  t.querySelector('progress')?.insertAdjacentHTML('afterend','<div class="rollCall">'+faces+'</div>')
 }
 if(p==='reveal'||p==='vote'){
  if(p==='reveal'&&t.querySelectorAll('.list section,.duo section').length>1)foot.insertAdjacentHTML('afterbegin',btn('showcase','Spotlight'))
  t.querySelectorAll('.list section').forEach((el,j)=>{el.style.setProperty('--entry',j);el.classList.add('unveilCard')})
 }
 if(p==='results'&&!s.skipped){
  t.querySelector('h1').textContent=e[2]
  if(g==='expert')t.querySelectorAll('.list section').forEach((el,j)=>{if(s.authors[j]==='REAL')el.classList.add('verified')})
  if(g==='sponsor')t.querySelectorAll('.list section').forEach((el,j)=>{
   const text=el.querySelector('div'),word=s.entries[j].word
   if(text)text.innerHTML=text.textContent.split(/([a-z]+)/i).map(w=>w.toLowerCase()===word?'<mark>'+esc(w)+'</mark>':esc(w)).join('')
  })
  if(g==='draw')t.querySelectorAll('.paper path').forEach((el,j)=>{el.setAttribute('pathLength','1');el.style.setProperty('--pass',j%2)})
 }
 if(p==='board'){
  const ids=keys(s.bonus).sort((a,b)=>s.bonus[b]-s.bonus[a]),best=s.bonus?.[ids[0]]
  if(best>0){const top=ids.filter(k=>s.bonus[k]===best);t.querySelector('.ranks')?.insertAdjacentHTML('afterend','<div class="ribbon">'+e[5]+' '+e[1]+' &nbsp; '+top.map(k=>esc(r.players[k].name)).join(' + ')+' · +'+best+'</div>')}
 }
 if(p==='winner'){
  const m=rememberMatch(r)
  foot.insertAdjacentHTML('beforeend',btn('shuffleNight','Suggest a game'))
  foot.insertAdjacentHTML('beforebegin','<button class="recapLink" data-cmd="recap">★ Game night standings · '+m.count+'</button>')
 }
 if(p==='lobby'&&standings().count)foot.insertAdjacentHTML('afterbegin',btn('recap','Game night'))
 if(p==='countdown')t.querySelector('h1').textContent=multiplier(s)>1?'Final round · Double points':e[3]
}
