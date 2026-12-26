// Ink drawings for the game shelf. Sizes are in the print coordinates of the box.
const jacketInk=[
 ['#5840ae','#ca83ff','#ffdf50','Bluffing'],
 ['#103753','#32b2a0','#ffe883','Deduction'],
 ['#ee4528','#ff9c37','#ffef70','Inventing'],
 ['#882250','#ec637e','#ffdc62','Debate'],
 ['#5d2487','#ef3b85','#71ffdd','Wordplay'],
 ['#124677','#3896cc','#88ff90','Trivia'],
 ['#157d86','#68dfb2','#ffe85e','Drawing'],
 ['#163d52','#258880','#ffe597','Risk taking'],
 ['#7b203c','#f9555d','#ffd458','Storytelling'],
 ['#23399c','#3e9edd','#ffdb54','Storytelling']
]
const pen=(d,c='none',st='',w=2)=>'<path d="'+d+'" fill="'+c+'"'+(st?' stroke="'+st+'" stroke-width="'+w+'"':'')+'/>'
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const tile=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
const stampAt=(x,y,s,angle,v)=>'<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+s+')">'+v+'</g>'
const twinkle=(x,y,s,c='#fff8ab',angle=0)=>stampAt(x,y,s,angle,pen('M0 -12Q1 -2 8 0Q1 2 0 12Q-1 2 -8 0Q-1 -2 0 -12',c))
const paintN=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const shelfIcons={
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 random:'<path d="M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3"/>',
 locker:'<path d="M7 4h10v5a5 5 0 0 1-10 0Zm0 2H3q0 6 5 6m9-6h4q0 6-5 6m-4 2v5m-4 1h8"/>',
 sound:'<path d="M3 9h4l5-5v16l-5-5H3ZM16 9q3 3 0 6m3-9q6 6 0 12"/>',
 mute:'<path d="M3 9h4l5-5v16l-5-5H3ZM16 9l6 6m0-6-6 6"/>',
 full:'<path d="M9 4H4v5m11-5h5v5m0 6v5h-5M4 15v5h5"/>',
 mix:'<path d="M4 7h7m6 0h3M4 17h3m6 0h7"/><circle cx="14" cy="7" r="3"/><circle cx="10" cy="17" r="3"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3l-1 1v.5m0 3v.1"/>',
 tour:'<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2ZM9 4v14m6-12v14"/>',
 play:'<path fill="currentColor" d="M6 4q0-2 2-1l13 8q1 1 0 2L8 21q-2 1-2-1Z"/>',
 prev:'<path d="m15.5 5-7 7 7 7" stroke-width="4"/>',
 after:'<path d="m8.5 5 7 7-7 7" stroke-width="4"/>',
 flip:'<path d="M20 10V5l-3 3a8 8 0 1 0 2 8M20 10h-6"/>',
 people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20q0-6 7-6t7 6m0-15q5 3 0 6m2 3q4 1 4 6"/>',
 join:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
 close:'<path d="M6 6l12 12M18 6 6 18"/>'
}
function pict(k){return '<svg class="pict" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="2.25" fill="none" stroke-linecap="round" stroke-linejoin="round">'+shelfIcons[k]+'</svg>'}
function toolKey(cmd,icon,label,show=false){
 return '<button class="key '+(show?'wide':'')+'" type="button" data-cmd="'+cmd+'" title="'+label+'" aria-label="'+label+'">'+pict(icon)+(show?'<span>'+label+'</span>':'')+'</button>'
}
function cityArt(seed,w,y,blocks,c,lit){
 return paintN(blocks,i=>{
  let x=i*w/blocks,h=32+((i+7)*139+seed*17+i*i*11)%145,l=w/blocks+1
  return tile(x,y-h,l,h,c)+tile(x+l*.2,y-h-8,l*.4,9,c)+(i%3?'':tile(x+l*.46,y-h-38,2,40,c)+dot(x+l*.46,y-h-38,2,'#ff6d9b'))+
  paintN(Math.floor(h/18),j=>paintN(Math.max(1,Math.floor(l/14)),k=>(j*97+k*41+i*i*33+seed)%19<6?tile(x+6+k*13,y-h+8+j*17,5,8,lit[(i*k+j+seed)%lit.length],1):''))
 })
}
function skyline(){
 let cord=''
 for(let dir of [1,-1]){
  let wire=pen('M-30 93Q318 328 641 -18','none','#120f29',7)
  for(let i=0;i<11;i++){
   const t=(i+.2)/11,u=1-t,x=-30*u*u+636*u*t+641*t*t,y=93*u*u+656*u*t-18*t*t,l=[20,8,24,10,31][i%5]
   let hue=['#ffbb4e','#fb7097','#83f9ec','#ffbb4e','#ba92ff'][(i+(dir===1?0:2))%5]
   wire+=stampAt(x,y,1,(i*13)%24-12, tile(-2,0,4,l,'#15112b')+tile(-7,l-1,14,12,'#141029',3)+tile(-5,l+5,10,2,'#78628a')+'<g class="filament" style="animation-delay:-'+i*.76+'s">'+dot(0,l+21,36,hue+'10')+dot(0,l+21,21,hue+'26')+tile(-10,l+10,20,25,hue,10)+tile(-5,l+12,10,17,'#fff5b8',5)+tile(-5,l+14,5,8,'#fff',3)+'</g>')
  }
  cord+=dir===1?wire:'<g transform="translate(1600 -14) scale(-1 1)">'+wire+'</g>'
 }
 return '<svg class="sky" aria-hidden="true" viewBox="0 0 1600 880" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#120f36"/><stop offset=".55" stop-color="#613e98"/><stop offset=".78" stop-color="#ed799a"/><stop offset="1" stop-color="#19112e"/></linearGradient><radialGradient id="moonlit"><stop stop-color="#ffcab07a"/><stop offset="1" stop-color="#f490cc00"/></radialGradient></defs>'+
 tile(0,0,1600,880,'url(#dusk)')+dot(1258,239,185,'url(#moonlit)')+dot(1258,239,53,'#ffdfa6')+dot(1277,221,51,'#473078')+
 paintN(165,i=>dot((i*953)%1600,(11+i*i*43)%478,.7+(i%4)*.38,'#ffdaeacf'))+paintN(24,i=>twinkle(36+(i*441)%1510,52+(i*101)%340,.3+i%4*.17,i%3?'#fff4cf':'#fd98c8'))+
 '<g opacity=".45">'+pen('M0 283q63-64 102-21 56-14 87 26h97q27 1 38 11H0M1010 277q12-14 53-14h73q28-32 89-8 40-8 62 22h42q16 0 25 8h-344','#ab83ce')+'</g>'+
 cityArt(1,1600,535,36,'#543884',['#b478d7','#ff8cb5'])+cityArt(4,1600,592,27,'#2b215f',['#9066cf','#ffac80','#be649c'])+cityArt(6,1600,641,24,'#18113d',['#8751ba','#ed807b','#fbbb74'])+
 tile(0,640,1600,240,'#110e26')+tile(95,0,18,670,'#131029')+tile(1470,0,18,670,'#131029')+tile(0,355,1600,10,'#150f32')+
 '<path d="M0 0H171Q87 127 63 375L9 558H0M1600 0h-129q65 137 78 396l29 189h22" fill="#22143f"/>'+cord+'</svg>'
}
function shelfLogo(){
 const type=paintN(7,i=>'<text x="'+(44+i*42)+'" y="'+(81+Math.round((Math.abs(3-i)**2)*.94))+'" transform="rotate('+[-7,-3,3,-3,3,0,8][i]+' '+(44+i*42)+' 69)" fill="'+(i<3?'#fff5db':'#ffde52')+'">'+'BOXJACK'[i]+'</text>')
 return '<svg class="shelfLogo" viewBox="-18 0 465 160" role="img" aria-label="BOXJACK The Knock Off Edition">'+twinkle(12,57,1.55,'#ffda50',-8)+twinkle(409,30,1.15,'#fc7996')+twinkle(398,79,1.7,'#ffe776',9)+
 '<g transform="translate(6 4) rotate(-4 202 72) scale(1.24 1)" text-anchor="middle" font-family="Lilita" font-size="75" stroke-linejoin="round" paint-order="stroke fill"><g transform="translate(0 10)" stroke="#100d29" stroke-width="14">'+type+'</g><g stroke="#120f31" stroke-width="12">'+type+'</g><g>'+type+'</g></g>'+
 '<g transform="translate(68 112) rotate(-5) skewX(-14)">'+pen('M-27 -15L325 -15 311 4 325 25H-32L-20 7Z','#f4457b','#130d2b',5)+'<text x="147" y="14" font-family="Lilita" font-size="24" letter-spacing="1.05" fill="#fff4d2" text-anchor="middle">THE KNOCK OFF EDITION</text></g></svg>'
}
function jacketScene(i){
 const [dark,light,pop]=jacketInk[i],ink='#201639'
 const beam=paintN(18,j=>stampAt(150,246,1,20*j,pen('M0 0L-32 -360H35Z','#ffffff24')))
 const stars=paintN(25,j=>twinkle((j*117+27)%300,(j*j*31+202)%375,.4+j%4*.18,j%2?'#fff6b9':pop,10))
 const bolt=pen('M6 0H34L16 33H30L0 72 8 41H-6Z',pop,ink,4)
 const clouds=paintN(15,j=>dot(j*24,376-j*49%42,21+j%4*6,dark))
 let scene='',front=''
 if(i===0){
  const pine=pen('M-22 0L-10 -26H-18L-7 -54H-14L0 -99 14 -54H7L20 -26H10L24 0Z',ink)
  const mansion=tile(0,0,63,90,ink)+pen('M-8 0L28 -43 70 0Z',ink)+tile(39,-57,11,36,ink)+tile(52,21,36,65,ink)+pen('M44 21L69 -20 96 21Z',ink)+paintN(6,j=>tile(10+j%3*19,11+Math.floor(j/3)*24,8,14,j%3?'#ffc262':'#fff69d'))
  const bat=pen('M-23 -9Q-6 -8 -4 -2L-3 -6 0 -4 4 -6 5 -1Q9 -7 25 -8Q17 -3 19 5Q9 2 1 10Q-7 3 -18 5Q-17 -4 -23 -9Z',ink)
  scene=dot(169,199,103,'#ffe3a42a')+dot(169,199,88,'#fff1a9')+dot(204,154,16,'#ffde88')+dot(216,183,8,'#ffde88')+stars+stampAt(61,183,.68,-17,bat)+stampAt(246,153,.54,16,bat)+stampAt(32,209,.4,19,bat)+stampAt(-3,295,1,-11,mansion)+stampAt(271,314,1,-3,pine)+stampAt(299,342,1.45,-7,pine)
  front=pen('M0 339Q76 311 163 355Q249 311 300 324V400H0Z','#291940')+paintN(4,j=>stampAt([13,42,265,290][j],352,.52+j%2*.25,j%2?8:-13,tile(-11,-28,22,35,'#42315e',10)+tile(-2,-21,4,12,ink)+tile(-6,-18,12,4,ink)))+twinkle(65,345,.85)+twinkle(209,359,.66)
 }else if(i===1){
  scene=dot(216,154,69,'#ffdd94')+cityArt(1,300,333,12,'#154051',['#ffc453','#9aeadd'])+paintN(34,j=>pen('M'+(j*89%315)+' '+(j*63%348)+'l-9 26','none','#e6fcff69'))+pen('M0 188L300 337V267Z','#bffdf13a')
  front=stampAt(-19,363,1,-5,tile(0,0,344,17,'#ffcc4e')+paintN(22,j=>pen('M'+j*16+' 1l-8 15h9l8-15Z',ink)))
 }else if(i===2){
  scene=beam+stars+stampAt(41,142,1.4,12,bolt)+stampAt(262,180,1.25,2,bolt)
  front=clouds+paintN(3,j=>stampAt(22+j*127,343,1,j*13-19,dot(0,0,18,'#ffcb22')+dot(0,0,13,'#fee582')+'<text text-anchor="middle" y="9" font-family="Lilita" fill="#e1762b" font-size="26">$</text>'))
 }else if(i===3){
  scene=beam+paintN(2,j=>stampAt(25+j*254,119,1,0,tile(-16,0,32,240,'#ffda93')+tile(-23,8,46,14,'#ffbc53')+tile(-10,22,6,194,'#ffae49')+tile(3,22,6,194,'#ffae49')))+stars
  front=tile(0,339,300,61,'#6c3026')+tile(0,339,300,10,'#ffb24a')+stampAt(247,332,1,0,tile(-33,-6,62,13,'#521f39',3)+tile(-28,-3,57,6,'#ffd099')+tile(-26,-18,58,13,'#292348',3)+tile(-22,-15,54,6,'#ffe8b4'))
 }else if(i===4){
  scene=paintN(7,j=>tile(j%2*38-9,56+j*47,261,38,'#22133940',16))+paintN(5,j=>stampAt([44,258,61,269,23][j],136+j*48,.85+j%2*.32,14*j-16,pen('M0 21Q-32 -4 -17-15Q-6-21 0-9Q9-23 20-14Q32-4 0 21Z','#ff6897','#fff7dd',3)))
  front=clouds+twinkle(38,306,1.8)+twinkle(233,349,1.25)
 }else if(i===5){
  scene=paintN(10,j=>stampAt(j*71%293,j*137%352,1,0,dot(0,0,12+j%3*9,'#7bffff4f')+dot(-5,-3,5,'#d8ffff9f')))+paintN(4,j=>stampAt(150,248,1,j*45,'<ellipse rx="162" ry="41" stroke="#effff670" stroke-width="3" fill="none"/>'))
  front=paintN(7,j=>dot(j*56,369-j*17%28,37,'#5cdb81'))+paintN(11,j=>dot(j*31,371-j*39%31,17,'#a3f962'))
 }else if(i===6){
  scene=paintN(9,j=>stampAt(j*37,0,1,12,tile(-16,-80,40,276,['#ff659a','#ffe377','#76e7e4'][j%3],20)))+stars
  front=paintN(10,j=>dot(j*35,371-j*53%34,26,['#ff659a','#ffe377','#76e7e4'][j%3]))
 }else if(i===7){
  scene=paintN(8,j=>stampAt(j*73%299,184+j*71%195,1,j*47-18,tile(-36,-42,72,84,'#fff3ce')+paintN(5,k=>tile(-29,-31+k*12,58,4,'#9a8d78'))))+stars
  front=tile(0,342,300,58,ink)+stampAt(232,339,1,-18,dot(0,0,29,'#f44861')+twinkle(0,0,1.5))
 }else if(i===8){
  scene=beam+paintN(2,j=>stampAt(j*310,0,1,0,paintN(7,k=>tile(-57+k*12,0,16,300-j*22,k%2?'#901a39':'#b82b3f',6))))+stars
  front=stampAt(-14,337,1,5,tile(0,0,350,42,ink)+paintN(20,j=>tile(j*18,5,9,9,'#fff2ce',2)+tile(j*18,27,9,9,'#fff2ce',2)))
 }else{
  scene=paintN(12,j=>dot(150,240,195-j*13,j%2?'#5869dd':'#68badf'))+stars+stampAt(40,145,1.3,11,bolt)+stampAt(279,204,1.3,12,bolt)
  front=clouds+stars
 }
 return '<svg class="jacket" viewBox="0 0 300 408" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="sky'+i+'" x1="0" y1="0" x2=".15" y2="1"><stop stop-color="'+dark+'"/><stop offset=".63" stop-color="'+light+'"/><stop offset="1" stop-color="'+dark+'"/></linearGradient></defs>'+tile(0,0,300,408,'url(#sky'+i+')')+scene+front+'</svg>'
}
function snackBar(){
 const vinyl='<g transform="translate(23 23)"><circle r="21" fill="#181127" stroke="#9271b8" stroke-width="2"/><circle r="16" fill="none" stroke="#7354a4" stroke-width="1.4"/><path d="M-19 0Q-18-11-10-16L0 0L20-1Q20 7 13 14Z" fill="#abd4ff" opacity=".42"/><circle r="9" fill="#ff668d"/><circle r="3" fill="#160f34"/></g>'
 const tub='<g stroke-linejoin="round" stroke="#211436" stroke-width="2.4"><path d="M8 19Q1 10 11 9Q13 2 21 6Q29-2 35 9Q44 7 38 21Z" fill="#ffdc7d"/><path d="M11 15Q13 10 18 14M26 11Q29 8 32 13" fill="none" stroke="#db9647"/><path d="M6 18H40L35 42H11Z" fill="#ff597a"/><path d="M14 19L17 41M23 19V41M32 19L29 41" stroke="#fff1ca" stroke-width="5"/></g>'
 return '<div class="easter">'+[['record','Play the record',vinyl],['snack','Have some popcorn',tub]].map(([c,t,v])=>'<button data-toy="'+c+'" title="'+t+'" aria-label="'+t+'"><svg viewBox="0 0 46 46">'+v+'</svg></button>').join('')+'</div>'
}
