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
 room:['Boxjack','Party room','','','#291739','#583671','#ffb772','']
}
const repeatArt=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
function scenery(g){
 const [name,,,,dark,mid,light]=sets[g]
 const rect=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
 const circ=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
 const path=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>'
 const group=(x,y,a,c='')=>'<g transform="translate('+x+' '+y+')"><g class="'+c+'">'+a+'</g></g>'
 const label=(x,y,t,size=26,c=light)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-family="Lilita" text-anchor="middle" font-size="'+size+'">'+t+'</text>'
 const pair=a=>a+'<g transform="translate(1600 0) scale(-1 1)">'+a.replace(/<text x="([^"]+)"/g,(_,x)=>'<text transform="translate('+(2*Number(x))+' 0) scale(-1 1)" x="'+x+'"')+'</g>' 
 const beam=path('M0 0L-240 760H260Z','url(#beam)')
 const city=rect(0,0,360,505,'#171943')+circ(215,95,52,'#fee6ae')+repeatArt(12,i=>group(30*i,125+i*71%170,rect(0,0,40,400,i%2?'#241e48':'#101534')+repeatArt(9,j=>rect(8+(j%2)*13,12+24*j,7,12,j%3?light:'#61618d'))))+rect(0,0,355,500,'url(#rain)')+rect(174,0,13,500,'#14112a')+rect(0,211,360,15,'#14112a')+rect(0,492,360,17,'#100e22')
 const bulbs=repeatArt(11,i=>circ(0,i*53,10,'#fff3a5')+circ(0,i*53,24,'url(#glint)'))
 const column=rect(12,0,108,600,'url(#brass)')+repeatArt(6,i=>rect(20+i*17,35,6,530,'#60312655',3))+rect(0,0,132,33,'#ffce89',6)+rect(0,566,132,34,'#ffce89',6)
 const candle=rect(0,0,26,110,'#f7d9a7',5)+group(13,0,circ(0,-20,64,'url(#glint)')+path('M0 0Q-18-12 0-45Q19-8 0 0','#ffec91'),'flame')
 const bottle=(color,h)=>rect(-9,-h,18,40,'#d4efff',5)+path('M-9 '+(29-h)+'L-36 0Q-37 9-25 9H25Q38 9 36 0L9 '+(29-h)+'Z','#d7efff')+path('M-26 0L-17-27H17L26 0Z',color)+group(0,-h,circ(3,-16,8,color)+circ(-10,-40,4,color),'fizz')
 const seat=rect(0,0,66,107,'#190f28',30)+circ(32,-15,30,'#1c142a')+rect(9,4,49,61,mid,22)
 const record=circ(0,0,56,'#181329')+circ(0,0,45,'#312440')+circ(0,0,37,'#130f23')+circ(0,0,20,'#ee577c')+circ(0,0,5,'#fff')
 let artboard=rect(0,0,1600,900,'url(#wall)')+rect(0,0,1600,680,'url(#stripes)')+rect(0,675,1600,225,'url(#floor)')+repeatArt(25,i=>path('M800 420L'+(i*150-1000)+' 900h6Z','#ffeabc17'))
 let L=''
 if(g==='room'||g==='alibi'||g==='print'){
  L=group(-90,95,city)+rect(0,600,300,28,'#171328')+rect(0,624,310,20,'#855144')
  if(g==='alibi')L+=group(0,94,rect(0,0,270,490,'#cbfaff'),'flash')+repeatArt(13,i=>rect(0,100+i*24,270,14,'#101525bb'))+group(115,392,circ(0,0,33,'#080f20')+rect(-55,28,110,168,'#080f20',39)+rect(-53,-20,106,10,'#080f20')+rect(-30,-50,60,35,'#080f20'),'shadowman')+group(87,708,rect(-85,0,255,80,'#181623')+rect(-79,-90,170,84,'#ca994c',6)+label(5,-40,'FILES',21,'#553222'))
  if(g==='print')L+=group(47,515,rect(0,0,182,245,'#122022',10)+rect(12,24,158,14,'#080e19')+group(29,32,rect(0,-142,123,140,'#f2ebce')+repeatArt(6,i=>rect(10,-130+18*i,99,6,'#748679')),'shred')+label(91,106,'LEGAL',24)+repeatArt(18,i=>rect(i*9+11,199,4,59,'#e1dfbd')))
  if(g==='room')L+=group(110,625,rect(-110,30,284,170,'#492341')+rect(-83,-41,201,79,'#e18452',15)+record+path('M76-15H54L28 21H35L62-5H76','#c5c1e6'))+group(33,784,rect(0,0,428,160,'#75416c',54)+rect(24,-48,214,172,'#985479',40)+rect(65,-68,130,114,'#e4984f',28)+path('M55-3L158 42 85 59Z','#f8be60'))
 }
 if(g==='who'){
  L=path('M0 595V177Q130-44 260 177V595Z','#110f2b')+group(0,12,path('M10 562V179Q130-4 250 179V562Z','#5e42a0')+circ(120,216,76,'#ffe9ba')+rect(115,75,17,500,'#130d2b')+rect(0,260,260,24,'#130d2b'))+group(65,457,candle)+group(145,514,candle)+group(226,435,candle)+rect(0,620,308,37,'#170f27')
  artboard+=group(230,690,repeatArt(8,i=>circ(150*i,0,194,'url(#mist)')),'mist')
 }
 if(g==='defend'||g==='scene'){
  L=repeatArt(8,i=>rect(i*36-14,-42,52,758,'url(#curtain)',25))+group(0,0,path('M0 0H725Q353 224 0 205Z','#7c1829')+path('M0 170Q340 182 712 0Q413 198 0 192Z',light))
  if(g==='defend')L+=group(56,53,column)+rect(0,585,385,168,'#683721')+repeatArt(4,i=>group(i*80,644,seat))+rect(0,715,425,74,'#45232a')+rect(0,711,425,13,light)
  else L+=group(236,132,bulbs)+group(0,758,repeatArt(8,i=>group(72*i,0,seat)))+group(0,701,rect(0,-103,101,125,'#151023',24)+circ(55,-138,38,'#17112c'),'extra')
 }
 if(g==='pitch'||g==='sponsor'){
  L=rect(18,90,164,584,'#150f35',22)+group(40,122,bulbs)+group(157,122,bulbs)+group(95,53,beam,'scanLight')
  if(g==='pitch')L+=group(57,567,rect(0,0,158,105,'#211b39',14)+path('M141 34L207-4V108L141 75Z','#191329')+path('M68 101L0 300H20L80 130L130 300H150L90 101Z','#191329')+circ(25,27,10,'#ff4455'))
  else L+=group(14,255,repeatArt(6,i=>group(0,i*72,rect(0,0,208,55,'#211236',23)+circ(26,27,15,i%2?'#ff4781':light)+rect(52,15,122,9,'#fff',5)+rect(52,31,67,8,'#d188ff',5))),'feed')
 }
 if(g==='expert'){
  L=repeatArt(3,i=>group(5,230+184*i,rect(0,0,240,22,'#152238')+group(50,-12,bottle('#85e369',87))+group(149,-12,bottle('#f453a6',120))))+group(120,525,circ(0,0,140,'url(#glint)'),'burst')
  L+=path('M0 61H220V161H173V105H0Z','#657aa1')
 }
 if(g==='draw'){
  L=rect(0,0,280,730,'#e9bf75')+repeatArt(10,i=>group(i*30,0,rect(0,-91,32,139+i*49%140,['#fa527c','#8ed6ed','#ffd755'][i%3],15),'drip'))+group(94,440,rect(-82,-130,179,244,'#ab6337')+rect(-68,-112,151,211,'#fff1d3')+circ(-17,-31,44,'#f77678')+path('M-61 76L12-60L80 76Z','#428d89'))+repeatArt(4,i=>group(28+i*57,622,rect(0,-60,43,142,'#fff4cb',6)+rect(0,-32,43,78,['#9b44ba','#f68b38','#e13650','#2a9c8f'][i])))
 }
 if(g==='time'){
  artboard+=repeatArt(144,i=>circ((i*223)%1600,(i*i*17)%900,1+i%3,'#e9f3ff'))
  L=group(38,395,repeatArt(7,i=>circ(0,0,280-i*31,i%2?'#352282':'#5343c0'))+repeatArt(12,i=>'<g transform="rotate('+30*i+')">'+rect(-4,188,8,42,light)+'</g>')+group(0,0,path('M0-130L15 0L0 214L-9 0Z',light),'hand'))+group(112,511,rect(-55,-55,110,110,'#ff896c',18)+label(0,10,'2099',25,'#121a3a'),'rift')
 }
 artboard+=pair(L)
 if(g==='room')artboard+=group(1390,663,rect(-30,-10,128,140,'#e75369',9)+repeatArt(4,i=>rect(i*32-28,0,12,120,'#ffd279'))+repeatArt(18,i=>circ(i*47%114-28,-(i*41%46),18,'#fff2b4')))
 const moving=g==='room'||g==='alibi'
 return '<svg viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="wall" x2="0" y2="1"><stop stop-color="'+dark+'"/><stop offset=".62" stop-color="'+mid+'"/><stop offset="1" stop-color="'+dark+'"/></linearGradient><linearGradient id="floor" x2="0" y2="1"><stop stop-color="#22152f"/><stop offset="1" stop-color="#0e0b1c"/></linearGradient><linearGradient id="beam" x2="0" y2="1"><stop stop-color="'+light+'" stop-opacity=".55"/><stop offset="1" stop-color="'+light+'" stop-opacity="0"/></linearGradient><linearGradient id="curtain"><stop stop-color="#390d2a"/><stop offset=".5" stop-color="#a72544"/><stop offset="1" stop-color="#450e29"/></linearGradient><linearGradient id="brass"><stop stop-color="#91624a"/><stop offset=".45" stop-color="#f6db9c"/><stop offset="1" stop-color="#895142"/></linearGradient><radialGradient id="glint"><stop stop-color="#fff9b4"/><stop offset="1" stop-color="#ffca4f" stop-opacity="0"/></radialGradient><radialGradient id="mist"><stop stop-color="#e4d5ff" stop-opacity=".52"/><stop offset="1" stop-color="#cfadff" stop-opacity="0"/></radialGradient><pattern id="stripes" patternUnits="userSpaceOnUse" width="60" height="60">'+rect(2,0,5,60,'#fff1')+'</pattern><pattern id="rain" width="61" height="96" patternUnits="userSpaceOnUse"><path d="M10 0L6 22M44 33L41 47M22 71L20 86" stroke="#92eeff" stroke-width="2" opacity=".45"/>'+(moving?'<animateTransform attributeName="patternTransform" type="translate" from="0 0" to="0 96" dur=".45s" repeatCount="indefinite"/>':'')+'</pattern></defs>'+artboard+'</svg>'
}
function world(g){
 if($('#set')?.dataset.set===g)return
 let scene=$('#set')
 if(!scene){scene=document.createElement('aside');scene.id='set';document.body.prepend(scene)}
 scene.dataset.set=g;scene.innerHTML=scenery(g)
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
