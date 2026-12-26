const faces={
 defend:`<path fill="#ffe6b0" d="M99 53Q52-15 54 49L72 86Q39 157 132 164T225 79Q260-6 196 24L170 48Z"/><path fill="#cc673b" d="M80 65Q116 42 130 89L91 97Z"/><path d="m96 68 23 10m58 0 23-12m-94 18v6m82-6v6"/><ellipse cx="146" cy="119" rx="53" ry="32" fill="white"/><path fill="#272038" d="M132 103h27q-11 24-27 0Z"/><path d="M145 118v11h-26m26 0h24"/><path fill="#ec5458" d="M130 156h34l-7 21h-22Z"/><g transform="rotate(30 230 85)"><path stroke-width="14" d="M236 48v96"/><rect x="202" y="31" width="77" height="39" rx="7" fill="#ab6947"/><path stroke="#ffcf44" stroke-width="8" d="M220 39v22m39 0V39"/></g>`,
 sponsor:`<path fill="#7ee0c0" d="M40 155 87 92Q68 22 153 30t80 72l39 55Z"/><circle cx="108" cy="54" r="39" fill="#7ee0c0"/><circle cx="198" cy="54" r="39" fill="#7ee0c0"/><path fill="#2e2242" d="M55 49h197l-24 35q-51 31-75-17-32 52-80 13Z"/><path stroke="white" d="m91 69 9-10m98 12 10-11"/><path fill="#ec648a" d="M94 110q40 40 88 3l72-16q30 4 5 22l-70 13q-60 38-95-22Z"/><path fill="#fff" d="M251 74h40v51h-40Z"/><path d="M263 88h14m-14 12h9"/>`,
 expert:`<path fill="#fff" d="M57 115Q4 87 63 65 28 20 99 34q-4-48 51-6 48-46 55 8 72-22 43 29 53 22-1 46l-40 36H87Z"/><ellipse fill="#ffa47b" cx="151" cy="101" rx="76" ry="65"/><path fill="#ff80a3" d="M82 66q2-34 36-34 10-33 40-12 30-16 42 13 32 3 22 40Z"/><path d="M118 34q19 3 9 17m31-30-6 28m46-14-14 14"/><g fill="#c6fbff"><circle cx="111" cy="89" r="33"/><circle cx="191" cy="89" r="33"/></g><path d="M145 88h11m-58-6 14-11m68 15 16-16" stroke-width="8"/><path fill="#fff" d="M109 148q9-32 42-16 22-16 41 16l-42-4Z"/>`,
 draw:`<path fill="#fed454" d="m192 131 56-111 22 10-57 113-28 19Z"/><path fill="#fc6cab" d="M67 112Q37 14 143 13q80 0 63 94 47-22 55 9 16 55-50 28 7 47-53 10-28 39-60-2-79 37-61-14 6-19 30-26Z"/><path d="M83 128q-18 25-39 17m73-8-19 15m60 2-8-20m61 10-25-16"/><ellipse cx="108" cy="78" rx="14" ry="22" fill="white"/><path d="M108 78v7m45-6 18-7-11-7"/><path fill="#fff" d="M111 108h48q-26 26-48 0Z"/><path fill="#6956bc" d="M64 43Q88-4 154 18l32 21Z"/><path d="m115 19 9-13"/>`,
 print:`<path fill="#ffc773" d="M78 80 51 13l72 31h64l65-29-19 74 24 19-38 30-66 29-79-38-26-23Z"/><path fill="#fff" d="M61 99q55-8 91 34 51-46 92-34l-92 68Z"/><path d="m91 71 31 13m66 0 25-14m-104 18v5m90-7v5"/><path fill="#201735" d="M139 126h26l-13 12Z"/><path fill="white" d="M182 98h84l11 71h-83Z"/><path d="M203 115h47m-44 14h39m-24 26 8-12 6 9 17-9"/><path fill="#433556" d="M99 47h101L184 8h-66Z"/>`,
 scene:`<path fill="#302442" d="M72 73q0-60 79-60t80 60v87H72Z"/><path fill="#fff8dc" d="M90 111V71q11-53 62-10 58-43 60 13v44Z"/><path d="M126 68v11m50-11v11"/><path fill="#ffb649" d="m128 92 24-11 24 11-24 19Z"/><path fill="#292343" d="M52 113h197v58H52Z"/><path stroke="#fff" d="M77 130h139m-132 20h54m19 0h44"/><g transform="rotate(-25 52 109)"><path fill="white" d="M52 89h101v22H52Z"/><path stroke-width="13" d="m67 95 10 10m21-10 10 10m21-10 10 10"/></g>`,
 time:`<path fill="#6054bb" d="M43 150 111 36l29 61 51-68 69 122Z"/><circle cx="149" cy="94" r="72" fill="#ffad4e"/><circle cx="149" cy="94" r="60" fill="#fff6da"/><path fill="#ff5777" d="M78 44Q8 4 70 8l34 15Zm127-20q87-44 21 26Z"/><path d="M103 72l26 21m-25 0 23-24m44 0 24 23m-24 0 24-24M130 125q16-24 35 0"/><path stroke="#ff5575" d="M150 42v58l37 13"/><path fill="#ffe62b" d="m252 54-30 41h19l-12 36 48-56h-21l15-21Z"/>`
}
Object.assign(cast,faces)
cast.defend='<g transform="translate(-1 10) scale(.96 .91)"><path fill="#241c3a" d="M59 181Q65 132 140 132Q220 133 224 181Z"/><path fill="#fff5d3" d="M100 155L133 181H155L183 155Z"/>'+
cast.defend.replace('<g transform="rotate(30 230 85)">','<g class="mallet"><g transform="translate(21 6) rotate(24 230 85)">').replace('M130 156h34l-7 21h-22Z','M144 162l-20-8v23l20-9 20 9v-23Z')+'</g></g>'
const stars=['Boo','Scout','Honk','Judge Biscuit','Mint','Dr. Cortex','Inky','Clause','Cut','Tick']
const titles=['Who Said<br>That?','The<br>Alibi','Pitch<br>Please','Defend<br>That!','Secret<br>Sponsor','Questionable<br>Expert','Drawn<br>Together','The Fine<br>Print','The Missing<br>Scene','The Worst<br>Timeline']
let selected=0
const num=i=>String(i+1).padStart(2,'0')
const shelfOnline=()=>!!firebaseConfig.databaseURL
const makeGameBox=(g,i)=>`<button aria-label="Select ${games[g][0]}" data-cmd="select${i}" style="--cover:${games[g][2]};--edge:${jacketInk[i][0]};--hot:${jacketInk[i][2]}" class="case">
 <div class="lid" data-ink="${i}">${jacketScene(i)}
 <div class="imprint"><b>✦ BOXJACK</b><span>№ ${num(i)}</span></div>
 <div class="letter">${titles[i].split('<br>').map(word=>'<span>'+word+'</span>').join('')}</div>
 ${art(g)}<div class="boxSeal">${seal(g)}</div><div class="edition"><span>★</span>${stars[i]}<span>★</span></div></div>
 <div class="spine"><span>${games[g][0]}</span><b>${num(i)}</b></div><div class="topside"></div>
 <div class="boxback"><small>★ &nbsp; ${games[g][0]} &nbsp; ★</small>${art(g)}<p>${games[g][3]}</p><div class="mini">${esc(bank[g][0])}</div></div>
 <div class="leftside"></div><div class="underside"></div></button>`
function showcase(i){
 resetFlip();selected=(i+10)%10
 const g=liveGames[selected],[title,desc,c]=games[g]
 document.body.style.setProperty('--glow',c);theme(g);shine(g)
 const focus=document.activeElement
 document.querySelectorAll('.case').forEach((b,k)=>{
  const d=(k-selected+15)%10-5
  const out=Math.abs(d)>2,turn=d<0?-1:d>0?1:0
  if(Math.abs(+b.dataset.slot-d)>4||Math.abs(+b.dataset.slot)>2&&!out)b.getAnimations().forEach(a=>a.cancel())
  b.dataset.slot=d;b.style.setProperty('--d',d);b.style.setProperty('--a',Math.abs(d));b.style.setProperty('--side',turn)
  b.style.zIndex=10-Math.abs(d);b.dataset.current=d===0;b.tabIndex=d===0?0:-1
  b.setAttribute('aria-label',d===0?'Flip '+title:'Select '+games[liveGames[k]][0]);b.setAttribute('aria-hidden',out?'true':'false')
  b.style.pointerEvents=out?'none':'auto'
 })
 const start=shelfOnline()&&!data?'Host online':data?'Play game':'Pass & play'
 const cmd=data||shelfOnline()?g:'table'
 const set=$('#caption')
 set.innerHTML=`<div class="gameInfo" aria-live="polite"><div class="gameMeta"><span>${pict('people')} 3–8 players</span><b></b>${jacketInk[selected][3]}</div>
 <h1>${title}</h1><p>${desc}</p></div>
 <div class="actions"><div class="launch">${!data&&shelfOnline()?'<button data-cmd="table" class="tableBtn">Pass & play</button>':''}<button class="launchBtn" data-cmd="${cmd}">${pict('play')}${start}</button></div>
 <div class="sublinks"><button data-cmd="preview-${g}">${pict('help')}How to play</button><button data-cmd="tour">${pict('tour')}Tour</button><button id="flip" data-cmd="flip">${pict('flip')}Flip box</button></div></div>`
 document.querySelectorAll('.tab').forEach((t,k)=>t.setAttribute('aria-pressed',k===selected))
 $('#serial').textContent=num(selected)+' / 10'
 if(focus?.classList.contains('case'))$('.case[data-current=true]').focus({preventScroll:true})
 else if(focus?.classList.contains('tab'))$('.tab[aria-pressed=true]').focus({preventScroll:true})
 else if(focus?.classList.contains('launchBtn'))$('.launchBtn').focus({preventScroll:true})
}
function menu(){
 document.body.dataset.phase='menu';delete document.body.dataset.game;world('room');booth.music(10)
 const quiet=localStorage.quiet==='1'
 const link=data?toolKey('close','close',couch?'Leave table':'Close '+code,true):shelfOnline()?'<a class="key wide joinBtn" href="join.html" title="Join a room" aria-label="Join a room">'+pict('join')+'<span>Join room</span></a>':''
 main.innerHTML=`<div class="skybox">${skyline()}<div class="spotBeams"></div></div>
 <nav class="shelfNav"><div class="navCluster">${toolKey('library','grid','All games',true)}${toolKey('locker','locker','Trophies')}</div>${shelfLogo()}<div class="navCluster">${link}${toolKey('sound',quiet?'mute':'sound',quiet?'Unmute':'Mute')}${toolKey('mix','mix','Sound booth')}${toolKey('full','full','Fullscreen')}</div></nav>
 <div class="collection">
 <div class="display"><div class="plinth"></div><div class="glitter" aria-hidden="true">${paintN(8,n=>'<span style="--i:'+n+'">✦</span>')}</div>${liveGames.map(makeGameBox).join('')}
 <button data-cmd="prev" aria-label="Previous game">${pict('prev')}</button><button data-cmd="after" aria-label="Next game">${pict('after')}</button></div>
 <div class="shelfEdge"><div class="ledge"></div><div class="indicator"><span id="serial"></span><div class="tabs">${liveGames.map((g,i)=>`<button class="tab" title="${games[g][0]}" aria-label="${games[g][0]}" data-cmd="select${i}" style="--cover:${games[g][2]}"><span></span></button>`).join('')}</div><button class="diceBtn" data-cmd="random" title="Surprise me" aria-label="Surprise me">${pict('random')}<span>Surprise me</span></button></div></div>
 <div class="console"><div id="caption"></div></div>
 </div>`
 showcase(selected)
 let start=null,ignoreUntil=0
 const display=$('.display');liveShelf(display)
 display.onpointerdown=e=>{if(e.isPrimary&&e.button===0)start=[e.clientX,e.clientY]}
 display.onpointercancel=()=>start=null
 display.onpointerup=e=>{
  if(!start||!e.isPrimary)return
  const dx=e.clientX-start[0],dy=e.clientY-start[1];start=null
  if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)&&!busy){
   ignoreUntil=performance.now()+360;act(dx<0?'after':'prev')
  }
 }
 display.addEventListener('click',e=>{if(performance.now()<ignoreUntil)e.stopPropagation()},{capture:true})
}
function allGames(){
 const d=document.createElement('dialog')
 d.className='picker';d.setAttribute('aria-label','All games')
 d.innerHTML='<div class="pickTop"><h2>All games</h2>'+snackBar()+'<button aria-label="Close" class="pickerClose">'+pict('close')+'</button></div><div class="pickGrid">'+liveGames.map((g,i)=>'<button data-id="'+i+'" aria-pressed="'+(selected===i)+'" style="--pick:'+games[g][2]+'"><div>'+art(g)+(cabinet.unlocked.includes(g)?'<em title="Figure collected">★</em>':'')+'</div><span>'+games[g][0]+'</span><small>'+jacketInk[i][3]+'</small></button>').join('')+'</div>'
 document.body.append(d)
 d.querySelector('.pickerClose').onclick=()=>d.close()
 d.onclick=e=>{const toy=e.target.closest('[data-toy]');if(toy){d.close();act(toy.dataset.toy);return}const b=e.target.closest('[data-id]');if(!b)return;d.close();booth.effect('slide');showcase(+b.dataset.id)}
 d.onkeydown=e=>{
  const b=e.target.closest('[data-id]')
  if(!b)return
  const cols=getComputedStyle(d.querySelector('.pickGrid')).gridTemplateColumns.split(' ').length
  const k={ArrowRight:1,ArrowLeft:-1,ArrowDown:cols,ArrowUp:-cols}[e.key]
  if(!k)return
  e.preventDefault();d.querySelectorAll('[data-id]')[(+b.dataset.id+k+10)%10].focus()
 }
 d.onclose=()=>d.remove();d.showModal();d.querySelector('[aria-pressed=true]').focus()
}
window.addEventListener('keydown',e=>{
 if(!$('.collection')||$('dialog')||e.altKey||e.metaKey||e.ctrlKey||busy)return
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();act(e.key==='ArrowRight'?'after':'prev')}
 if(!e.repeat&&e.key.toLowerCase()==='g')allGames()
 if(!e.repeat&&e.key.toLowerCase()==='r')act('random')
 if(!e.repeat&&/^[0-9]$/.test(e.key))act('select'+((+e.key+9)%10))
})
const costumes={
 who:'<path fill="white" d="M11 16Q12-2 27 4q15-4 17 12L37 13l-6 5-6-5-6 4Z"/>',
 alibi:'<path fill="#d99051" d="M10 14 15 2l12 4 12-4 6 12Z"/><path d="M5 15h45"/>',
 pitch:'<path fill="#17142e" d="M8 21h40l-3 10H33l-5-6-5 6H11Z"/><path stroke="white" stroke-width="2" d="m14 26 3-3m19 3 3-3"/>',
 defend:'<path fill="#f25377" d="m18 45 10 4 10-4v10l-10-4-10 4Z"/>',
 sponsor:'<path fill="#17142e" d="M4 12h48L39 4H17Z"/><path fill="white" d="M36 38h17v12H36Z"/><path d="M41 44h7"/>',
 expert:'<g fill="#a2f7ff88"><circle cx="18" cy="26" r="9"/><circle cx="38" cy="26" r="9"/></g>',
 draw:'<path fill="#fa4992" d="M4 16Q17-4 40 6l8 9Z"/><path d="M22 5V1"/>',
 print:'<circle cx="37" cy="25" r="9" fill="#fff9"/><path fill="none" d="M44 32q15 12 2 21"/>',
 scene:'<path d="M5 15h46L42 4H14Z" fill="#312750"/><path stroke="white" d="m14 12 7-6m6 6 7-6"/>',
 time:'<circle cx="28" cy="11" r="10" fill="#ffed93"/><path d="M28 6v6l5 2"/>'
}
