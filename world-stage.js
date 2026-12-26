const WorldStage=(()=>{
// Landscape frames use a shared 1600 x 900 camera. All artwork is local.
const sets={
 who:['Midnight hotline','Call sheet','Hot gossip','Listener ratings','#361951','#995ada','#e4bcff','You’re on the air…'],
 alibi:['Precinct 09','Detective’s notes','Evidence log','Case records','#0c303e','#238b96','#f5ce78','A new file lands on Scout’s desk.'],
 pitch:['Capital Tower','Pitch deck','Investor meeting','Market share','#8b2850','#f0814a','#ffe153','The board is listening.'],
 defend:['District court','Defense brief','Exhibit','Court docket','#4e1525','#ac492b','#fbcd75','All rise for Judge Biscuit.'],
 sponsor:['Mint • Live','Creator feed','On air','Trending now','#30124a','#c5288c','#60ffe3','Someone paid for this broadcast.'],
 expert:['Channel 404','Lesson plan','Pop quiz','Peer review','#102c49','#116996','#78fbaa','Today’s lesson is highly questionable.'],
 draw:['The atelier','Sketchbook','Gallery opening','Auction results','#164256','#379689','#ffca57','The gallery opens tonight.'],
 print:['Executive suite','Private contract','Terms & conditions','Shareholders','#123b33','#47755e','#ffd678','Please initial every page.'],
 scene:['Soundstage 7','Shooting script','Now screening','Top billing','#35131f','#a51b32','#ffcb72','Quiet on the set.'],
 time:['Chronology lab','Time drive','Divergence','Time anomalies','#141340','#4e32a8','#5bf7ff','The future is missing.'],
 room:['BOXJACK The Knock Off Edition','Party room','','','#291739','#583671','#ffb772','']
}
const pen=(d,c='none',st='',w=2)=>'<path d="'+d+'" fill="'+c+'"'+(st?' stroke="'+st+'" stroke-width="'+w+'"':'')+'/>'
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const tile=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
const stampAt=(x,y,s,angle,v)=>'<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+s+')">'+v+'</g>'
const twinkle=(x,y,s,c='#fff8ab',angle=0)=>stampAt(x,y,s,angle,pen('M0 -12Q1 -2 8 0Q1 2 0 12Q-1 2 -8 0Q-1 -2 0 -12',c))
const paintN=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
// Original scenery drawn in layers. Stage uses full width. The edge cameras
// preserve the aspect ratios of the illustrations in either orientation.
function knockSet(game){
 const n=paintN,p=pen,c=dot,r=tile,t=stampAt,S=twinkle
 const ink='#110e26',ivory='#fff3cd',brass='#ffcb70',u=id=>'url(#kn-'+id+')'
 const ellipse=(x,y,a,b,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"/>'
 const ring=(x,y,a,s,w=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+a+'" stroke="'+s+'" stroke-width="'+w+'" fill="none"/>'
 const group=(a,cls='')=>'<g class="'+cls+'">'+a+'</g>'
 const tilt=(x,y,d,a)=>'<g transform="rotate('+d+' '+x+' '+y+')">'+a+'</g>'
 const txt=(x,y,m,size,fill=ivory,space=1.5)=>'<text x="'+x+'" y="'+y+'" font-family="Display" font-size="'+size+'" letter-spacing="'+space+'" text-anchor="middle" fill="'+fill+'">'+m+'</text>'
 const moving=(motion,a,time,delay=0,origin='50% 50%',loop=false)=>'<g class="kAnim" style="--anim:k'+motion+';--period:'+time+'s;--delay:-'+delay+'s;transform-origin:'+origin+';'+(loop?'--dir:normal;--ease:linear':'')+'">'+a+'</g>'
 const cycle=(m,a,time,delay=0,origin)=>moving(m,a,time,delay,origin,true)
 const [,,,,dark,mid,lit]=sets[game]
 let defs='',back='',west='',east='',fore='',effects=''
 const grad=(id,colors,way='v')=>{
  const tag=way==='r'?'radialGradient':'linearGradient'
  defs+='<'+tag+' id="kn-'+id+'" '+(way==='v'?'x2="0" y2="1"':way==='d'?'x2="1" y2="1"':'')+'>'+colors.map((col,i)=>'<stop offset="'+(i/(colors.length-1))+'" stop-color="'+col+'"/>').join('')+'</'+tag+'>'
  return u(id)
 }
 const pat=(id,w,h,art)=>{defs+='<pattern id="kn-'+id+'" width="'+w+'" height="'+h+'" patternUnits="userSpaceOnUse">'+art+'</pattern>';return u(id)}
 const clip=(id,shape,a)=>{defs+='<clipPath id="kn-'+id+'">'+shape+'</clipPath>';return '<g clip-path="url(#kn-'+id+')">'+a+'</g>'}
 const ref=(id,a)=>{defs+='<g id="kn-'+id+'">'+a+'</g>';return '<use href="#kn-'+id+'"/>'}
 const glint=grad('glint',['#fff7ce92','#ffe27930','#ff974300'],'r'),shine=grad('gleam',[lit+'99',lit+'28',lit+'00'],'r')
 const gold=grad('gold',['#a05937','#fed074','#fff8be','#e68b39','#9c4928'],'h')
 const steel=grad('steel',['#2f3c64','#7893b8','#bfe5ea','#617b9b','#393760'],'h')
 const shadow=(x,y,a,b)=>ellipse(x,y,a,b,'#100a2152')
 const sparkles=(count,y,h,seed,col=ivory)=>n(count,j=>{let x=(j*457+153+seed*141)%1600,Y=y+((j+5)*(j+seed*3)*61)%h;return j%8?c(x,Y,1+(j%5)*.42,col+'95'):moving('Breathe',S(x,Y,.5+j%3*.28,col),1.8+j%4,.37*j)})
 const globe=(x,y,size,col)=>c(x,y,size*3.1,glint)+c(x,y,size,col)+c(x-size*.17,y-size*.24,size*.56,'#fff9d3')
 const aurora=(x,y,w,h)=>ellipse(x,y,w,h,shine)
 const skyline=(base,count,palette,lights,seed=3)=>n(count,i=>{
  const w=1600/count+1,h=68+((i+seed)*173+i*i*7)%191,x=i*(w-1),y=base-h
  return r(x,y,w,h,palette[(i*13+seed)%palette.length])+r(x+5,y-13,w*.43,14,palette[(i*13+seed)%palette.length])+(i%4?'':r(x+8,y-56,3,48,ink)+c(x+9.5,y-56,3,'#ff566f'))+n(3,j=>n(5,k=>k*22+27>h||(j*5+k*7+i)%5===0?'':r(x+w*(.1+.3*j),y+12+k*22,w*.17,9,lights[(i+j+k*k)%lights.length])))
 })
 const deck=(h,cols,fill,stripe)=>r(0,h,1600,901-h,fill)+n(cols,i=>p('M'+(800+(i-cols/2)*69)+' '+h+' L'+(800+(i-cols/2)*170)+' 904','none',stripe,3))+n(4,i=>r(0,h+9+i*i*(900-h)/12,1600,i+2,stripe))
 const top=(cols)=>r(0,0,1600,900,grad('sky',cols))
 const vignette=(col)=>r(0,0,1600,900,grad('v',['#00000000','#00000000',col],'r'))
 const ray=(x,y,w,h,col,slant=0)=>t(x,y,1,slant,p('M-12 0H12L'+w+' '+h+'H-'+w+'Z',col))
 const drape=(x,col,flip=1)=>'<g transform="translate('+x+' 0) scale('+flip+' 1)">'+p('M-5 -15H378Q315 172 84 455Q47 569 126 921H-8Z',col)+n(4,i=>p('M'+(80+i*72)+' -1Q'+(52+i*35)+' 251 32 439Q0 540 '+(11+i*21)+' 911L'+(47+i*20)+' 911Q14 542 56 423Q'+(60+i*36)+' 261 '+(125+i*72)+' -2Z','#2c0a2a64'))+p('M335 -5Q294 183 44 448Q45 620 124 918','none',brass,6)+p('M-6 426L89 455 78 487 -8 454Z',gold)+r(75,460,6,100,brass)+c(78,559,12,brass)+p('M76 557L56 614H97Z',gold)+'</g>'
 const leaf=(x,y,s,rot,color)=>t(x,y,s,rot,p('M0 0Q-48 -25 -12 -114Q49 -87 0 0',color)+p('M0 0L-11 -96','none','#caffcd65',3))
 const plant=(x,y,s,a,b)=>t(x,y,s,0,n(8,j=>leaf(0,-63,1+(j*j%6)/9,-78+j*23,j%2?a:b))+p('M-45 -78H45L31 0H-31Z','#262136')+r(-51,-87,102,18,gold,5)+r(-32,-13,64,7,brass,3))
 const scene={}
 // Detective agency overlooking an elevated rail line.
 scene.alibi=()=>{
  const cyan='#7dfff7',darkTeal='#092236'
  back=top(['#091731','#205174','#4bb8b1','#ec9b5e'])+c(320,220,169,'#ffe0b5')+skyline(507,38,['#225470','#15415c'],['#92e9cd','#faba79','#6986a0'],6)+skyline(611,24,['#122b46','#153956'],['#b8bdfa','#ffd479','#41bda9'],9)
  back+=r(0,602,1600,46,darkTeal)+r(0,605,1600,4,cyan)+cycle('Coast',r(0,552,368,52,'#16374c',15)+r(0,591,368,5,'#ff7475')+n(16,i=>r(10+i*22,559,16,24,'#ffe987',4))+c(363,587,8,'#ffdd78'),16,7)+r(0,645,1600,255,'#0a2333')+r(0,650,1600,188,grad('pond',['#1b7281','#0c2742']))+n(96,i=>r(i*233%1600,656+(i*61)%169,9+i*79%124,1+i%4,i%4?'#6fd8d144':'#ffaf6266',3))
  const rain=n(138,j=>p('M'+(j*473%1780)+' '+(j*137%1004-149)+'l-11 31','none','#b7efff44',1+j%3))
  back+=cycle('Rain',rain,1.2)+r(0,0,1600,74,darkTeal)+n(6,i=>r(304+i*212,43,16,633,'#071626'))+r(0,358,1600,14,darkTeal)+r(0,647,1600,34,darkTeal)+n(6,j=>r(0,30+j*27,1600,16,'#07152be6'))+r(0,686,1600,223,'#0c1e2e')+r(0,709,1600,5,'#478188')+r(0,820,1600,89,'#07101d')
  const photo=(x,y,d,id)=>t(x,y,1,d,r(-46,-53,92,109,'#fff1cf')+r(-40,-47,80,83,'#203957')+c(0,-17,18,'#091a33')+r(-30,1,60,35,'#091a33',20)+p('M-36 -17L24 -12','none','#ee5c50',6)+txt(0,51,id,12,ink,2)+c(0,-48,6,'#ff4141'))
  const paper=r(0,0,127,158,ivory)+r(7,13,88,12,'#30334a')+n(9,i=>r(9,34+12*i,107-(i%3)*13,5,'#a18171'))
  west=r(-15,95,302,537,'#061529',10)+r(-10,106,284,510,grad('cork',['#804833','#bb7551','#553243']),6)+t(34,159,.84,-8,paper)+photo(209,245,7,'02')+photo(74,371,-13,'01')+t(154,371,.82,10,paper)+photo(123,498,9,'03')+p('M69 149L212 202L71 324L203 371L117 450L69 149','none','#d93649',4)+n(3,j=>c([69,212,71][j],[149,202,324][j],8,'#ff603b'))+t(132,560,1,-9,r(-112,-18,224,45,'#142036',6)+txt(0,13,'CASE  09',25,'#ffc666',5))
  const lamp=p('M325 705L225 517L327 319','none','#0a1320',31)+p('M325 697L225 517L327 319','none','#2d6474',13)+c(226,518,25,steel)+c(226,518,13,darkTeal)+r(265,692,138,33,darkTeal,18)+t(313,308,1,25,ray(0,49,220,403,grad('litDesk',['#fff4b999','#ffe4b74a','#fff2b900']))+ellipse(0,52,85,23,'#fff2ae')+p('M-86 50Q-64 -11 -25 -14V-44H25V-13Q66 4 86 50Z','#082333')+r(-89,39,178,14,'#207887',7)+c(0,53,66,glint))
  east=r(201,0,261,900,darkTeal)+r(205,0,6,650,'#50a6a9')+t(314,168,1,-3,r(-111,-46,222,92,'#050e22',10)+r(-105,-40,210,80,'#12516a',8)+r(-101,-36,202,72,'#102037',7)+moving('Breathe',txt(0,17,'MOTEL',48,'#ff8583',3),4.3))+r(6,710,462,217,'#262333')+r(2,712,454,29,'#774445')+r(0,712,465,6,'#fea665')+lamp+t(176,691,1,-7,shadow(30,15,110,21)+r(-37,-19,146,35,'#c3905b',5)+r(-36,-16,144,23,ivory,3)+r(-36,-22,150,7,'#ad5b43'))+t(152,656,1,0,r(28,-55,39,38,'none')+ring(47,-32,22,ivory,10)+r(-35,-68,80,74,'#fff1d7',11)+ellipse(5,-67,40,8,'#eac19e')+ellipse(5,-67,32,6,'#341628')+moving('Ride',p('M0 -81Q20 -104 6 -117T11 -153','none','#ffeac77a',6),4))
  fore=tilt(790,795,-6,r(-50,788,1700,52,'#ffbf33')+n(24,j=>p('M'+(j*77-40)+' 790h34l-39 48h-34Z','#251735')))+vignette('#0411228a')
 }
 // Double-height wood panelling with scales of justice and a jury box.
 scene.defend=()=>{
  const wood='#53232a',oak='#873b2a',teak='#331323',cream='#ffe9a8'
  const panel=grad('oak',['#401c28','#773022','#361425'],'h')
  const pillar=grad('ivory',['#b8593a','#ffcb7c','#fff4c6','#f0a661','#ab422d'],'h')
  const frame=(x,y,w,h)=>r(x,y,w,h,teak,5)+r(x+5,y+4,w-10,h-8,'#c6733d',4)+r(x+8,y+8,w-16,h-16,panel,4)+r(x+15,y+15,w-30,h-30,'#4d1a26',3)+r(x+20,y+21,w-40,h-41,'#69252a',3)
  back=top(['#371225','#bb542a','#56212a'])+n(11,j=>frame(-27+j*152,122,151,539))+r(0,84,1600,36,oak)+r(0,112,1600,9,'#ffb04f')+r(0,0,1600,80,panel)+r(0,69,1600,8,brass)+r(0,625,1600,167,wood)+n(12,i=>frame(i*138-16,660,137,161))+r(0,628,1600,25,'#401326')+r(0,629,1600,6,'#f69b52')+deck(802,28,grad('floor',['#61262a','#291122']),'#f880443e')
  const rosette=c(800,366,247,teak)+ring(800,366,234,'#ffd077',7)+ring(800,366,204,'#bf612a',3)+n(36,j=>tilt(800,366,j*10,c(800,147,5,'#ffbd62')))+c(800,366,190,'#c47b36')
  back+=rosette+aurora(800,320,333,330)+p('M541 899L603 807H997L1059 899Z','#a62c34','#efb853',6)
  const col=(x,s)=>t(x,22,s,0,r(17,98,121,530,pillar)+n(7,i=>r(23+i*16,116,8,487,'#501e293b',4))+r(-7,2,176,35,pillar,6)+r(0,37,162,48,'#ca6f3e',12)+n(2,j=>c(19+j*121,61,27,pillar)+c(19+j*121,60,16,oak)+c(19+j*121,60,9,'#f7d08d'))+r(10,82,136,20,pillar,7)+r(9,609,141,21,pillar,8)+r(0,629,163,24,pillar,4)+r(-5,648,176,26,pillar,4))
  const pan=(x,y)=>t(x,y,1,0,p('M-43 100L0 0L43 100Z','none',cream,3)+p('M-53 100H51Q43 128 0 128Q-42 126 -53 100',gold,'#702324',3))
  const scale=t(162,283,1,0,r(-9,-49,18,260,gold,9)+r(-40,192,80,17,gold,7)+r(-63,205,126,13,gold,5)+moving('Wave',p('M-118 27Q-113 1 -61 9T0 -8Q25 15 68 9T118 27','none',cream,9)+pan(-115,25)+pan(115,25),4.6,1,'50% 5%')+c(0,0,17,brass)+S(0,-54,1.6,cream))
  const book=(x,y,w,col)=>r(x,y,w,46,col,7)+r(x+19,y+6,8,34,brass)+r(x+w-27,y+6,8,34,brass)+r(x+w/2-36,y+15,72,12,'#fcdf9f88',4)
  west=drape(0,'#ab2438')+col(255,.77)+r(-9,502,302,406,teak)+frame(10,534,266,304)+r(-9,500,315,25,gold,5)+scale+book(-12,742,238,'#1e3142')+book(7,697,240,'#972330')+book(-39,650,244,'#253a34')
  const juror=(x,y,i)=>t(x,y,1,i*4-6,r(-41,0,86,135,'#29172a',36)+c(0,-19,34,'#281728')+p('M-29 12L0 45L26 12',cream)+p('M-8 21H10L4 28L10 58H-10L-4 28Z','#de4953')+ellipse(-15,-22,5,8,ivory)+ellipse(11,-22,5,8,ivory)+(i===1?ring(-16,-22,12,brass)+ring(10,-22,12,brass):''))
  const mallet=t(288,654,1,29,r(-171,-10,184,24,'#8d442a',10)+r(-162,-7,144,7,'#ed9851',3)+r(-167,-14,24,32,gold,9)+r(-38,-75,85,132,panel,12)+r(-40,-27,89,46,gold)+n(2,j=>r(-49,-81+j*129,106,26,panel,8)+r(-46,-77+j*129,100,6,'#ffc46a',2)))
  east=drape(450,'#9e2439',-1)+col(89,.75)+frame(158,265,251,221)+juror(207,412,0)+moving('Lift',juror(294,418,1),5,1)+juror(374,414,2)+frame(114,488,356,358)+r(91,472,375,34,gold,4)+r(133,512,268,60,teak,7)+txt(263,553,'JURY',33,cream,6)+ellipse(289,777,118,37,teak)+ellipse(287,767,117,32,'#c4753e')+ellipse(286,756,112,27,wood)+moving('Swing',mallet,4.8,1,'10% 33%')
  fore=vignette('#25091d77')
 }
 // Rooftop art studio. Painted canvas, paper swallows and a rack of brushes.
 scene.draw=()=>{
  const blue='#105075',sea='#26a99d',coral='#ff617d',yolk='#ffce4a',snow='#fff2ce'
  const fabric=pat('weave',9,9,p('M0 0H9M0 4H9M3 0V9','none','#feffed19',1.2))
  const swatch=(x,y,w,h,rot,col)=>t(x,y,1,rot,p('M0 0L'+w+' -4l-13 6 14 4 -17 2 12 3 -7 '+(h-22)+' 12 6 -21 1 16 6L0 '+h+'l6 -7 -16 3 9 -14Z',col))
  const blot=(x,y,sz,col)=>t(x,y,sz,18,p('M-48 -24C-107 -122 -29 -56 -15 -37Q0 -110 8 -33C68 -94 58 -60 32 -13Q127 -7 38 9C90 63 63 72 14 31Q10 105 -6 45Q-39 12 -81 61Q-61 25 -45 9Q-119 -15 -48 -24Z',col)+n(9,j=>c(j*41%220-112,85-j*67%178,2+j%6,col)))
  const clouds=p('M0 323Q5 286 92 299Q145 184 239 286Q288 242 360 321H498Q544 321 555 344H0Z',snow)
  back=top(['#2181a7','#74d9d9','#fbcf86','#68ac87'])+c(405,260,138,'#fff3a2')+moving('Smoke',clouds+t(965,-70,1.4,0,clouds),13)+skyline(703,29,['#25667b','#228496'],['#71c3c8','#ffe68c','#5ba49d'],5)+n(7,i=>r(184+i*206,0,16,667,blue)+r(180+i*206,0,4,667,'#d0ffd4'))+r(0,205,1600,16,blue)+r(0,498,1600,17,blue)+r(0,642,1600,151,'#1e5564')+r(0,645,1600,31,'#b56f39')+r(0,648,1600,6,'#ffdd81')+deck(770,32,grad('plank',['#bb7849','#75374e']),'#66384a6b')
  back+=t(800,404,1,-3,r(-480,-298,987,659,'#13334e77',6)+r(-500,-326,1000,660,'#bf7340',6)+r(-492,-320,986,640,grad('teal',['#043655','#217377','#145362']))+r(-491,-320,984,639,fabric)+n(3,j=>swatch(-339,-126+j*98,718-j*35,140,-8,'#073a5c5c'))+blot(-407,216,.73,'#f9e04e')+blot(406,-184,.82,'#ff7984')+swatch(-493,-221,166,42,-40,'#ffdd88')+swatch(363,324,156,43,-37,'#ffdd88'))
  const cords=p('M0 64Q246 234 758 -28','none',ink,5)+n(5,i=>{let x=57+i*104,y=94+Math.sin(i*.85)*34;return t(x,y,.65,i*6-19,moving('Wave',r(-53,0,106,131,snow)+r(-47,5,94,97,[coral,yolk,blue,sea,'#ff8834'][i])+[S(0,52,2.8),c(0,56,33,coral),blot(0,56,.46,yolk),p('M-42 99L18 21 44 99Z',ivory),ring(0,55,29,blue,10)][i]+r(-8,-12,16,36,'#c3793c',5),3+i*.4,i,'50% 0%'))})
  const easel=t(122,456,.95,-9,p('M-85 -76L-159 486H-123L-42 -78M73 -102L171 486H124L25 -98','#bf643e',ink,6)+r(-14,-252,31,353,'#ef9f4d',6)+r(-159,-174,322,363,'#77384a',3)+r(-154,-169,311,349,snow,3)+r(-144,-158,292,318,'#ffb542')+c(-46,-58,75,'#fff397')+p('M-144 78L0 -21L148 68V161H-144Z','#dd4466')+p('M-144 22Q-66 -11 68 161H-144Z','#7345b8')+p('M-144 151Q-30 84 148 20V161H-144Z',blue)+S(108,-81,2.6,snow)+r(-32,-177,62,33,ink,4)+r(-172,180,349,28,'#af6633',3))
  west=cords+easel+blot(122,830,1.28,coral)
  const brush=(x,y,d,col,w)=>t(x,y,w,d,r(-11,-155,22,193,'#e59243',8)+r(-15,-185,30,58,steel,4)+p('M-14 -175Q-48 -200 7 -264Q8 -238 19 -225Q34 -191 14 -175',col,ink,4)+p('M-14 -210Q-1 -218 1 -240','none',ivory,4))
  const tin=(x,y,s,col)=>t(x,y,s,0,r(-63,-133,126,133,'#405768',10)+r(-58,-119,116,100,col)+r(-44,-119,17,101,'#ffffff59')+ellipse(0,-131,63,17,'#bac8be')+ellipse(0,-131,52,10,'#20354e')+r(-62,-16,124,9,steel))
  const paints=[coral,yolk,'#9c63f8','#71e2da','#fe8651']
  east=r(68,689,395,233,'#512d3e')+r(54,681,406,38,'#bd7441',9)+r(54,683,400,8,'#ffdb81',4)+tin(334,682,1.3,blue)+n(5,j=>brush(304+j*12,519,-42+19*j,paints[j],1.12+j%2*.27))+tin(186,686,.89,coral)+p('M132 576Q183 550 240 578V611Q215 620 223 598Q207 589 205 627T188 623V597L134 584Z',coral)+t(304,177,.89,13,ellipse(0,0,160,99,snow)+ellipse(55,21,37,23,'#13475e')+n(5,j=>c(-107+j*49,[21,-34,-57,-56,-34][j],23,paints[j])))+n(5,j=>cycle('Drop',c(170+j*58,232,6+j%3*2,paints[j]),4+j*.5,j))
  fore=r(0,0,1600,900,fabric)+vignette('#25102e5e')
 }
 // Penthouse law office. Signing desk at golden hour.
 scene.print=()=>{
  const navy='#101d25',green='#134934',cream='#ffe6a9',brass2='#ce8a46'
  const sun=grad('horizon',['#fcf4b2','#ffd264','#f77950'])
  back=top(['#3c3458','#ea7066','#ffb266','#1c3541'])+c(1223,272,230,glint)+c(1223,272,135,sun)+n(6,j=>r(1089,289+24*j,272,2+j*2,'#fa8b68'))+skyline(520,38,['#80505c','#965056'],['#ffac71','#ffd897','#bd7371'],6)+skyline(638,24,['#382940','#54334d'],['#c08378','#ea955c','#ffdb9c'],8)
  back+=n(5,i=>r(64+i*364,0,22,704,navy)+r(68+i*364,0,3,704,brass2))+r(0,622,1600,28,navy)+r(0,640,1600,5,brass)+r(0,650,1600,257,'#112d30')+deck(700,24,grad('floor',['#28433b','#0b2026']),'#ecda7f22')
  const deco=p('M300 63H1300V661H300Z','#0a2328cb',brass2,6)+p('M325 85H1275V628H325Z','none','#e7bb635c',2)+n(7,i=>tilt(801,337,i*3-9,p('M801 90L1111 337L801 584L491 337Z','none','#cdb66647',3)))
  back+=deco+aurora(806,332,530,450)+p('M-10 828L232 736H1360L1610 828V903H-10Z','#623127',ink,6)+p('M-10 835L238 744H1350L1610 835V869H-10Z','#ac5d36')+p('M306 865L449 758H1150L1294 865Z',green,cream,4)+r(0,873,1600,7,brass2)
  const books=(y,k)=>n(9,i=>{let h=76+(i*43+k*17)%52;return t(i*26+8,y,1,0,r(0,-h,23,h,['#455d37','#8c3340','#124039','#231b36'][(i+k)%4],3)+r(2,7-h,19,3,brass)+r(2,-14,19,3,brass)+r(9,17-h,5,29,brass2))})+r(0,y,262,12,gold)
  const lamp=t(129,527,1.05,0,ray(0,-134,122,175,grad('lamp',['#ffea90d5','#fff9a300']))+r(-7,-144,14,136,gold)+ellipse(0,0,71,19,gold)+p('M-91 -126Q-93 -193 0 -193T91 -126Z','#1b9163',navy,6)+r(-91,-131,182,9,cream,5)+p('M-62 -154Q-40 -179 -8 -177','none','#60ffc9',6))
  west=r(0,0,266,900,'#321c21')+r(0,0,248,900,'#170f24')+books(171,0)+books(315,2)+books(532,3)+books(684,1)+books(829,2)+r(243,0,14,900,gold)+lamp+plant(176,870,1.58,'#368b59','#216351')
  const doc=t(0,0,1,-4,r(-112,-157,224,313,cream,5)+r(-105,-149,210,298,ivory,4)+r(-84,-120,167,6,brass2)+txt(0,-76,'CONTRACT',26,green)+n(8,i=>r(-79,-54+i*14,155-(i%3)*21,5,'#87583f'))+p('M-72 108Q-62 18 -58 98Q-36 32 -54 116Q-9 60 -18 100L13 92','none',navy,4)+c(58,91,31,'#bd2448')+S(58,91,1.8,'#ffe996'))
  const stamp=t(197,721,1,11,r(-70,-31,140,29,'#45242a',6)+r(-57,-42,114,24,gold,4)+p('M-38 -43Q-5 -71 -32 -109Q-42 -166 0 -166T32 -109Q9 -71 38 -43Z','#592427',navy,5)+r(-14,-144,9,32,'#b67042',6))
  east=t(309,283,.99,11,r(-130,-180,260,365,navy,8)+r(-122,-172,244,349,brass2,4)+doc+r(-51,-185,102,44,gold,6))+t(321,758,1.2,0,r(-73,-239,166,240,navy,14)+r(-59,-225,141,213,'#254138',8)+ring(9,-133,52,gold,15)+cycle('Spin',n(12,i=>tilt(9,-133,i*30,r(6,-175,7,17,brass,2)))+r(-26,-137,70,8,cream,3),31)+r(-37,-56,99,16,gold,4))+r(88,750,374,23,'#341322')+moving('Lift',stamp,2.9)+t(260,813,1,-4,r(-137,-38,274,66,navy,4)+r(-130,-31,260,53,gold,4)+txt(0,6,'CLAUSE & CO.'.replace('&','&amp;'),28,navy,2))
  fore=vignette('#0716207a')
 }
 // Old picture palace with a working projector and illuminated curtains.
 scene.scene=()=>{
  const red='#b31437',wine='#600d27',black='#130d28',goldLight='#ffcf6e'
  const velvet=grad('velvet',['#470d2e','#ea3a48','#921638','#4f0a27'],'h')
  const reel=(x,y,s,rev)=>t(x,y,s,0,c(0,0,96,black)+ring(0,0,85,'#88718a',6)+cycle('Spin',n(6,i=>tilt(0,0,i*60,c(0,-53,24,'#c39dae')+c(0,-51,19,'#41223f'))),rev)+c(0,0,14,brass))
  const seat=(i,j)=>t(i*112-48+(j%2)*51,735+j*88,1.04,0,r(0,0,111,169,'#170c20',36)+r(6,4,99,148,j?'#491130':'#741530',32)+r(10,6,91,86,j?'#71132f':'#a6263b',30)+p('M15 41Q19 2 84 15','none','#ff685283',4)+r(91,76,25,49,black,9)+(i%4===1&&!j?ellipse(48,-6,37,42,black)+r(8,19,80,81,black,26):''))
  back=top(['#381021','#b92235','#4a0b34'])+n(28,j=>r(j*59,0,60,844,velvet))+r(224,57,1152,667,black,26)+r(240,75,1120,633,brass,7)+r(247,81,1106,620,black,7)+r(259,93,1082,595,grad('screen',['#4e365c','#925570','#49294d'],'r'),7)+r(257,100,1086,579,pat('silver',6,6,c(2,2,.88,'#fff6e243')))
  back+=ring(800,390,230,'#ffda9e52',4)+ring(800,390,210,'#ffda9e40',2)+p('M800 94V686M260 392H1343','none','#ffdaae45',2)+cycle('Spin',p('M800 390V141A249 249 0 0 1 1016 265Z','#ffddb527')+p('M800 390V141','none','#ffe7c860',5),13,'0','0% 100%')
  back+=n(5,i=>p('M'+(i*380-140)+' -4q172 225 380 0Z',i%2?red:wine,brass,5))+n(25,i=>globe(296+i*42,115,6,ivory))+n(3,j=>n(17,i=>seat(i,j)))
  const film=ref('film',r(0,0,116,134,ink)+n(6,i=>r(4,3+i*22,10,13,ivory,2)+r(102,3+i*22,10,13,ivory,2))+r(18,6,80,122,'#7c4568',4)+S(56,68,2.01,'#fca187'))
  west=drape(0,velvet)+t(60,-24,.8,9,cycle('Strip',n(12,j=>t(0,j*134,1,0,film)),4.5))+t(156,470,.87,0,p('M-67 50L-151 425H-117L-13 71L94 425H131L26 36Z',ink)+reel(-70,-134,1,9)+reel(116,-132,.94,8)+r(-145,-67,300,160,ink,19)+r(-132,-53,272,126,'#37213c',12)+n(7,j=>r(-110,-37+j*15,79,7,black,3))+r(120,-44,73,81,ink,7)+r(186,-62,30,112,gold,6)+globe(217,-7,19,ivory)+txt(50,32,'7',64,goldLight))
  const stripes=n(6,i=>p('M'+(i*32-95)+' -16h19l-23 33h-19Z',ivory))
  const clap=t(277,280,1.09,12,r(-126,-6,251,169,ink,12)+r(-115,0,228,33,black)+stripes+moving('Swing',r(-125,-54,240,37,black,4)+t(0,-36,1,0,stripes),2.8,2,'0% 100%')+c(-110,-12,15,steel)+txt(0,89,'TAKE  7',38,ivory,4)+r(-100,109,201,4,ivory)+r(-100,135,201,3,ivory))
  const popcorn=t(305,824,1,-8,n(24,i=>c(i*71%173-85,-182-i*43%73,17+i%7,'#f2c379'))+n(17,i=>c(i*49%175-86,-179-i*7%58,17+i%8,'#fff1b5'))+p('M-103 -181H103L80 0H-81Z',ivory,black,7)+n(5,i=>p('M'+(-98+i*42)+' -177h24l'+(19-i*10)+' 174h-19Z',red))+ellipse(0,-99,75,49,goldLight)+txt(0,-85,'POP',41,red))
  east=drape(450,velvet,-1)+clap+popcorn+n(4,j=>cycle('Up',c(203+j*54,532-j*7,11,ivory),3+j,j*1.4))
  fore=moving('Breathe',p('M335 460L1337 104V684Z',grad('projection',['#fff1c554','#fff1c520','#fff1c509'],'h')),2.9)+vignette('#1f071f5a')
 }
 // A fractured astrolabe. Clock hands and toothed rings run in opposing directions.
 scene.time=()=>{
  const blue='#50eeff',violet='#9972ff',pink='#fb7db1',black='#0e0b2e'
  const starfield=sparkles(260,2,895,8,'#c5e9ff')
  const gear=(x,y,s,d,col)=>t(x,y,s,0,cycle('Spin',n(16,i=>tilt(0,0,i*22.5,r(-12,-116,24,34,col,5)))+ring(0,0,85,col,32)+n(6,i=>tilt(0,0,i*60,r(-8,-77,16,73,col)))+ring(0,0,22,col,12),d,7))
  const vortex=grad('vortex',['#0a0522','#25124f','#32228b','#9059ea','#19124a','#0b0b2c'],'r')
  back=top(['#060923','#1c154a','#130838'])+ellipse(800,366,930,656,vortex)+starfield+n(4,i=>ring(800,371,343+i*18,i%2?'#72ebffc0':'#eb85ff63',i%2?6:2))+cycle('Spin',n(48,i=>tilt(800,371,i*7.5,r(797,5,6,i%4?11:28,blue,3)))+n(6,i=>tilt(800,371,i*60,S(800,55,1.4,ivory))),81)
  back+=n(7,i=>tilt(800,364,i*51,p('M800 42L797 177 775 205 780 249 746 283','none',i%2?'#f9d4ff88':'#63f2ff65',4)))+r(0,709,1600,199,grad('gridwash',['#31156500','#100d39','#09061e']))+deck(730,38,'#100934ad','#afa1ff69')+r(0,727,1600,4,violet)+ellipse(799,769,313,45,'#4a28c3ac')+ellipse(799,762,299,32,'#242451')
  const clock=t(70,319,1,0,c(0,0,252,black)+ring(0,0,241,gold,12)+ring(0,0,217,violet,5)+n(60,i=>tilt(0,0,i*6,r(-2,-216,5,i%5?11:23,i%5?blue:ivory)))+n(12,i=>txt(Math.sin(i*Math.PI/6)*168,-Math.cos(i*Math.PI/6)*168+13,''+(i||12),35,i%2?blue:ivory))+cycle('Spin',p('M0 -184L10 0L0 22L-10 0Z',blue),42,6,'50% 89.32%')+t(0,0,1,118,p('M0 -122L14 0L0 29L-14 0Z',gold))+c(0,0,22,brass)+c(0,0,11,black))
  west=clock+gear(79,739,1.44,37,'#5941ab')+gear(274,581,.94,21,'#8264cc')+gear(302,762,.65,13,'#f3b957')+S(264,151,2,ivory)+S(191,531,1.4,blue)
  const sand=t(284,380,1.15,-13,r(-117,-164,234,33,gold,7)+r(-117,133,234,33,gold,7)+r(-109,-140,11,280,brass)+r(97,-140,11,280,brass)+p('M-86 -130Q-83 -43 0 0Q-83 51 -86 132H86Q83 52 0 0Q85 -52 86 -130Z','#57e8ff4c',blue,5)+p('M-62 -83Q-46 -33 0 0Q49 -31 62 -83Z',brass)+p('M-75 124L0 74 75 124Z',brass)+moving('Breathe',r(-2,-10,4,101,ivory),1)+p('M-63 -111Q-58 -71 -43 -60M66 113Q58 63 38 53','none',ivory,6))
  const shard=(x,y,a,k)=>t(x,y,k,a,p('M-62 -86L55 -23 16 69 -38 54Z','#7960c2','#c6f8ff',4)+p('M-61 -85L16 68 -38 54Z','#483182')+p('M55 -23L16 69 6 -43Z',blue))
  east=gear(418,96,1.1,30,'#8356ce')+moving('Ride',sand,4)+gear(435,827,1.42,35,'#7850b8')+moving('Ride',shard(136,155,-67,.61)+shard(138,681,30,.93)+shard(314,697,53,.52),3.6,2)+S(231,127,1.96,blue)+S(395,585,1.29)+S(192,578,1.34)
  fore=vignette('#08032172')+n(6,i=>moving('Breathe',S(i*319+44,i*113%701+99,1+i%3*.53,i%2?pink:blue),2.1+i/3,i))
 }
 // Cut-paper radio booth. The cord and receiver are separate from the city.
 scene.who=()=>{
  const rose='#ff548c',plum='#351943'
  back=top([plum,'#a04182','#ff937b'])+c(1280,268,174,'#ffbc87')+skyline(680,23,['#391b51','#582460'],['#ff8e70','#ffcd98'])+n(5,i=>r(i*400,0,17,700,ink))+r(0,655,1600,260,plum)+r(0,655,1600,19,ink)
  west=t(143,448,1,-14,r(-17,120,34,280,ink)+r(-126,-82,252,242,ink,100)+r(-111,-82,222,227,brass,100)+r(-91,-200,182,330,ink,90)+r(-76,-185,152,295,rose,76)+n(7,i=>r(-69,-129+i*29,112,15,plum,8))+c(0,84,14,ivory))+tilt(165,145,-7,r(31,98,262,89,ink,21)+txt(162,158,'ON AIR',48,rose))
  east=t(278,730,1.1,8,p('M-185 57L-109 -118H99L187 51V101H-185Z',rose,ink,12)+c(0,-5,92,plum)+c(0,-5,43,ivory)+n(10,i=>tilt(0,-5,i*36,c(0,-73,13,rose)))+moving('Ride',p('M-204 -119Q-228 -246 0 -231T204 -119L97 -116L79 -157H-79L-97 -116Z','#ff93aa',ink,12),1.5))+n(3,i=>ring(266,469,54+i*32,brass,6))
 }
 scene.pitch=()=>{
  const mint='#5df2b1',navy='#112543'
  back=top(['#348ab6','#d6f7ed'])+skyline(650,26,['#246286','#327c93'],['#99dcd5','#e3fff4'])+n(7,i=>r(i*264,0,19,700,navy))+p('M0 600L760 586 1600 600V900H0Z',navy)+p('M390 647H1210L1600 900H0Z','#d47b46')+p('M390 647H1210L1600 858H0Z','#ffb565')
  const chair=t(80,634,1,-9,r(-143,-210,286,402,ink,60)+r(-128,-199,256,364,'#15536c',50)+n(5,i=>r(-111,-125+i*52,213,7,navy))+r(-72,146,360,78,ink,25)+r(-88,23,286,61,navy,19))
  west=chair+t(143,193,1,-4,r(-182,-78,364,156,navy,8)+txt(0,-19,'BULL & CO.',39,mint)+txt(0,40,'VENTURES',28,ivory,6))
  east=tilt(300,250,5,r(55,90,434,322,navy,13)+n(6,i=>r(69,118+i*48,420,2,'#36718e'))+p('M87 369L139 290 185 313 237 176 281 252 402 132','none',mint,13)+p('M342 119L430 109 416 199Z',mint))+t(310,723,1,11,c(94,-20,77,navy)+c(94,-20,51,ivory)+r(-108,-113,216,235,navy,29)+txt(0,23,'CEO',53,mint))
 }
 scene.expert=()=>{
  const chalk='#f9edc6',green='#125247'
  back=r(0,0,1600,900,'#ed9643')+r(32,45,1536,734,ink,20)+r(49,60,1502,692,green)+n(8,i=>r(49,132+i*81,1502,2,'#ffffff14'))+r(11,743,1578,27,'#ffd886')+r(301,720,145,23,chalk,8)
  west=t(155,539,1,-18,ring(0,0,192,brass,14)+c(0,0,157,ink)+c(0,0,145,'#51c6dc')+p('M-129 -61L-69 -116 -29 -79 -57 -44 -14 -20 -46 21 -83 10Z M37 -62L120 -55 133 25 70 104 38 72 53 31 1 24Z','#bddc60')+r(-9,189,18,87,ink)+r(-109,251,210,29,ink,11))+tilt(157,205,-13,txt(162,216,'2 + 2 = 5?',54,chalk))
  east=n(3,i=>t(259+i*84,623,1,i*15-21,r(-39,-190,78,566,[brass,'#ef5949','#4089cf'][i])+p('M-39 -190L0 -306 39 -190Z',chalk)+p('M-14 -264L0 -306 14 -264Z',ink)))+t(272,214,1,20,ring(0,0,106,chalk,5)+txt(0,37,'F+',118,'#ff927d'))
 }
 scene.sponsor=()=>{
  const pink='#f74290',foam='#69ffd7'
  back=r(0,0,1600,900,'#47125e')+p('M0 0H839L0 760Z',pink)+p('M1600 0V900H902Z','#6743e2')+c(817,391,300,'#ff9867')+n(13,i=>r(494,349+i*23,640,4+i,'#47125e'))+deck(654,25,ink,'#ad4ce8')
  const tv=(x,y,a)=>t(x,y,1,a,r(-170,-119,340,238,ink,26)+r(-156,-103,312,201,'#824ede',17)+r(-143,-87,237,174,ink,29)+n(6,i=>r(-129+i*35,-70,35,140,[ivory,brass,foam,pink,'#3a4be1','#f46554'][i]))+c(125,-43,22,ink)+c(125,16,22,brass))
  west=tv(134,660,4)+tv(174,416,-9)+tilt(149,174,-12,txt(153,209,'LIVE!',93,ivory))
  east=n(4,i=>t(279,195+i*120,1,6,p('M-158 45L-76 -46 0 45 83 -46 164 45','none',i%2?foam:brass,23)))+t(283,700,1,13,c(0,0,135,pink)+txt(0,25,'$0.99',75,ivory))
 }
 scene[game]()
 const box=(cl,w,h,a,fit='none')=>'<svg class="'+cl+'" aria-hidden="true" focusable="false" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="'+fit+'">'+a+'</svg>'
 const special=group(aurora(72,658,299,352)+aurora(1522,658,299,352)+sparkles(41,82,765,21,lit),'kBeacon')
 return box('setSky',1600,900,'<defs>'+defs+'</defs>'+back)+box('wing west',450,900,west,'xMinYMid meet')+box('wing east',450,900,east,'xMaxYMid meet')+box('fxPane',1600,900,fore+'<g id="levelGlow">'+special+'</g>'+effects)
}

function show(game,view='host'){
 if(!sets[game]||game==='room')return hide();
 let el=document.getElementById('worldBackdrop')
 if(!el){el=document.createElement('aside');el.id='worldBackdrop';el.setAttribute('aria-hidden','true');document.body.prepend(el)}
 if(el.dataset.game!==game){el.innerHTML=knockSet(game);el.dataset.game=game}
 el.hidden=false;el.dataset.view=view;document.body.dataset.worldView=view
}
function hide(){const el=document.getElementById('worldBackdrop');if(el)el.hidden=true;delete document.body.dataset.worldView}
return {show,hide}
})()
