// Landscape frames use a shared 1600 x 900 camera. All artwork is local.
const sets={
 who:['Séance parlor','Spirit board','Apparitions','Soul count','#361951','#995ada','#e4bcff','The house has a question…'],
 alibi:['Precinct 09','Detective’s notes','Evidence log','Case records','#0c303e','#238b96','#f5ce78','A new file lands on Scout’s desk.'],
 pitch:['Studio 8','Design desk','Commercial break','Market share','#8b2850','#f0814a','#ffe153','Going live in three… two…'],
 defend:['District court','Defense brief','Exhibit','Court docket','#4e1525','#ac492b','#fbcd75','All rise for Judge Biscuit.'],
 sponsor:['Mint • Live','Creator feed','On air','Trending now','#30124a','#c5288c','#60ffe3','Someone paid for this broadcast.'],
 expert:['Lab 404','Lab terminal','Specimens','Peer review','#102c49','#116996','#78fbaa','Safety rating pending.'],
 draw:['The atelier','Sketchbook','Gallery opening','Auction results','#164256','#379689','#ffca57','The gallery opens tonight.'],
 print:['Executive suite','Private contract','Terms & conditions','Shareholders','#123b33','#47755e','#ffd678','Please initial every page.'],
 scene:['Soundstage 7','Shooting script','Now screening','Top billing','#35131f','#a51b32','#ffcb72','Quiet on the set.'],
 time:['The last observatory','Time drive','Divergence','Time anomalies','#141340','#4e32a8','#5bf7ff','The future is missing.'],
 room:['BOXJACK The Knock Off Edition','Party room','','','#291739','#583671','#ffb772','']
}
function world(g){
 if($('#set')?.dataset.set===g)return
 let scene=$('#set')
 if(!scene){scene=document.createElement('aside');scene.id='set';document.body.prepend(scene)}
 scene.dataset.set=g;scene.setAttribute('aria-hidden','true');scene.innerHTML=g==='room'?(document.body.classList.contains('join')?skyline():''):knockSet(g)
 const a=sets[g]
 for(const [k,v] of Object.entries({dark:a[4],mid:a[5],lit:a[6]}))document.documentElement.style.setProperty('--'+k,v)
}
// The cabinet is persistent on each device. No player text is stored.
const cabinet=JSON.parse(localStorage.bjShelf||'{"xp":0,"keys":[],"unlocked":[],"wear":{}}')
const prizes=[
 ['skin','Mint glaze',1],['hat','Crown',2],['tag','Neon trim',3],['win','Star spin',4],['cover','Midnight print',5],['decor','Disco lights',6],['skin','Sunset',7],['hat','Top hat',8],['tag','Gold foil',9],['secret','Cosmic visitor',10]
]
function applyLooks(){
 for(const [k,v] of Object.entries(cabinet.wear))document.body.dataset[k]=v
 localStorage.bjShelf=JSON.stringify(cabinet)
}
applyLooks()
function earn(s,roomId){
 const key=roomId+'-'+s.game+'-'+s.rev
 if(!['board','winner','results'].includes(s.phase)||s.skipped)return
 const id=roomId+'-'+s.game+'-'+s.round+'-'+(s.phase==='results'?s.rev:s.phase==='board'?s.rev-1:s.rev-2)
 if(cabinet.keys.includes(id))return
 cabinet.keys.push(id);cabinet.keys=cabinet.keys.slice(-100)
 cabinet.xp++
 if(!cabinet.unlocked.includes(s.game))cabinet.unlocked.push(s.game)
 applyLooks()
 if(cabinet.xp<=10)warn('Unlocked · '+prizes[cabinet.xp-1][1])
}
function collection(){
 const d=document.createElement('dialog')
 d.className='locker'
 const show=()=>{
 d.innerHTML='<button class="dismiss">×</button><h2>Trophy shelf</h2><p>'+cabinet.xp+' rounds · '+cabinet.unlocked.length+' / 10 figures</p><div class="figures">'+liveGames.map(g=>'<div class="'+(cabinet.unlocked.includes(g)?'earned':'locked')+'">'+art(g)+'</div>').join('')+'</div><div class="prizes">'+prizes.map(([k,v,n])=>'<button data-item="'+n+'" '+(cabinet.xp<n?'disabled':'')+'>'+v+'<small>'+(cabinet.xp<n?'Round '+n:cabinet.wear[k]===String(n)?'✓ Equipped':'Equip')+'</small></button>').join('')+'</div><p>Finish rounds on this device to unlock looks. Each game adds its figure.</p>'
 d.querySelector('.dismiss').onclick=()=>d.close()
 d.querySelectorAll('[data-item]').forEach(b=>b.onclick=()=>{
  const n=b.dataset.item,k=prizes[n-1][0]
  cabinet.wear[k]=cabinet.wear[k]===n?'':n;applyLooks();show()
 })
 }
 document.body.append(d);show();d.showModal();d.onclose=()=>d.remove()
}
function crew(i,g){
 // Ten silhouettes with eight distinct faces, material colors and accessories.
 const k=liveGames.indexOf(g)
 const bodies=[
 'M6 49V28C6 3 50 3 50 28V49L39 44 28 51 17 44Z',
 'M4 12L19 16Q28 10 37 16L52 12 47 29 54 39Q28 60 2 39L9 29Z',
 'M5 34Q4 14 19 13L13 5 26 10 29 3 34 12Q55 15 50 36Q49 51 28 50Q8 51 5 34Z',
 'M13 18Q27 7 43 18C60-1 58 49 46 33Q49 50 28 51Q6 50 10 33C-1 48-4 0 13 18Z',
 'M6 31C-2 14 15 5 25 17H31C43 5 58 15 50 31C59 57-2 57 6 31Z',
 'M5 34Q-2 20 9 17Q8 6 20 8Q28 0 35 10Q49 6 48 20Q59 28 49 38Q46 54 28 49Q9 54 5 34Z',
 'M8 36Q3 9 28 9Q53 9 48 36Q61 51 42 47Q39 56 28 47Q16 56 14 47Q-4 51 8 36Z',
 'M2 7 22 16H34L54 7 48 30 54 38 28 53 2 38 8 30Z',
 'M6 51V29Q6 8 28 8Q50 8 50 29V51L38 48H18Z',
 'M5 30a23 23 0 1 0 46 0a23 23 0 1 0-46 0'
 ]
 const hue=colors[i],ears=['M15 14 10 4 23 12','M37 13 47 5 44 17','M25 13 25 3 32 6','M33 14 39 5 45 12','M11 15 5 5 19 11','M20 12 14 6 28 9','M36 16 43 6 50 16','M19 12 26 5 34 11']
 const eyes=['M18 26v4m20-4v4','M15 27l6 2m14 0 6-2','M15 29l4-4 4 4m11 0 4-4 4 4','M18 26v4m17-2h6','M14 25l8 4m13 0 7-4','M16 26l5 5m-5 0 5-5m15 0 5 5m-5 0 5-5','M16 29h6m12 0h6','M17 26v5m22-5v5']
 const marks=['M9 35h5','M42 34h5','M10 34l3 4','M44 33l-2 4','M9 33l4 3','M41 37h5','M12 38h4','M40 36l4-2']
 const under=['','<path d="M9 25l9-6 11 6 10-6 9 6-6 10-14-3-13 3Z" fill="#fff8"/>','<path fill="#ff9f29" d="M18 36Q26 32 38 36L28 46Z"/>','<ellipse cx="28" cy="38" rx="12" ry="8" fill="#fff7dc"/>','','','', '<path d="M12 34L28 46 44 34L28 52Z" fill="#fff6cf"/>','<ellipse cx="28" cy="34" rx="17" ry="15" fill="#fff8df"/>','<path d="M8 30h4m32 0h4M28 46v3"/>']
 return `<svg class="buddy" viewBox="-4 -6 64 66" fill="${hue}" stroke="#19142e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path class="skin" d="${bodies[k]}"/><path d="${ears[i]}"/>${under[k]}<path class="eyes" d="${eyes[i]}" stroke-width="4" fill="none"/><path d="${['M23 37Q28 44 33 37','M21 38h14','M24 39q4-5 8 0','M23 37q6 8 10-1'][i%4]}" fill="none"/><path d="${marks[i]}" stroke="#fff"/>${costumes[g]}<path class="crown" fill="#ffd957" d="M12 10 9-4 20 2 28-5 36 2 47-4 44 10Z"/><path class="hat" fill="#41345a" d="M7 10h42L39 6V-5H17V6Z"/><g class="visitor"><ellipse cx="28" cy="27" rx="25" ry="23" fill="#aafa89"/><path d="M8 21Q19 21 23 34Q10 33 8 21M48 21Q36 21 33 34Q46 33 48 21" fill="#171129"/></g></svg>`
}
