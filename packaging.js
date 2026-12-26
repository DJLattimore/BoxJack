/* Game packaging illustrated directly in canvas, then applied to real Three.js geometry.
   No generated background or cover image is used. */
const Packaging=(()=>{
 const W=640,H=650,images={},surfaces={}
 function draw(g,face='front'){
  const c=document.createElement('canvas');c.width=face==='spine'?190:W;c.height=H
  const x=c.getContext('2d'),w=c.width,h=c.height
  const R=(a,b,c,d,fill)=>{x.fillStyle=fill;x.fillRect(a,b,c,d)}
  const line=(a,b,c,d,color,width=5)=>{x.strokeStyle=color;x.lineWidth=width;x.lineCap='round';x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()}
  const circle=(a,b,r,fill,stroke,width=4)=>{x.beginPath();x.arc(a,b,r,0,Math.PI*2);if(fill){x.fillStyle=fill;x.fill()}if(stroke){x.strokeStyle=stroke;x.lineWidth=width;x.stroke()}}
  const poly=(p,fill,stroke,width=5)=>{x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();if(fill){x.fillStyle=fill;x.fill()}if(stroke){x.strokeStyle=stroke;x.lineWidth=width;x.stroke()}}
  const text=(s,a,b,size,color=g.ink,font='Display',align='center',max=w-48)=>{x.fillStyle=color;x.textAlign=align;x.textBaseline='middle';x.font=size+'px '+font+', Display, sans-serif';x.fillText(s,a,b,max)}
  const frame=(color,m=15)=>{x.strokeStyle=color;x.lineWidth=3;x.strokeRect(m,m,w-2*m,h-2*m)}
  const turn=(a,b,rot,fn)=>{x.save();x.translate(a,b);x.rotate(rot);fn();x.restore()}
  const paper=(a,b,ww,hh,rot,fn)=>turn(a,b,rot,()=>{R(-ww/2+4,-hh/2+5,ww,hh,'#0004');R(-ww/2,-hh/2,ww,hh,'#f4e4be');fn?.(ww,hh)})
  const title=(lines,at,size,spacing,font='Box'+g.id,color=g.ink)=>lines.forEach((s,i)=>text(s,w/2,at+spacing*i,size,color,font,'center',w-64))
  const stamp=(s,a,b,rot,color)=>turn(a,b,rot,()=>{x.strokeStyle=color;x.lineWidth=5;x.strokeRect(-104,-28,208,56);text(s,0,0,28,color,'Display','center',190)})
  R(0,0,w,h,g.base)
  if(face==='spine'){
   R(0,0,11,h,'#0003');R(w-8,0,8,h,'#fff2')
   turn(w/2,h/2,Math.PI/2,()=>{text(g.name.toUpperCase(),0,0,58,g.ink,'Box'+g.id,'center',h-164)})
   text('BJ',w/2,42,34,g.ink);text('3–8',w/2,h-42,25,g.ink);frame(g.color,9)
  }else if(face==='back'){
   R(24,24,w-48,86,g.color);text(g.name, w/2,65,47,g.ink,'Box'+g.id)
   text(g.genre.toUpperCase(),w/2,149,24,g.ink,'Body')
   let y=202;g.rules.forEach((p,i)=>{
    circle(62,y,23,g.color);text(String(i+1),62,y,25,g.ink)
    x.font='25px Body';x.fillStyle=g.ink;x.textAlign='left';x.textBaseline='top';const words=p.split(' ');let l='',lines=[]
    for(let q of words){if(x.measureText(l+' '+q).width>470){lines.push(l);l=q}else l=(l+' '+q).trim()}lines.push(l)
    lines.forEach((l,j)=>x.fillText(l,106,y-14+j*29));y+=Math.max(93,lines.length*29+25)
   })
   R(40,580,w-80,2,g.ink);text('3–8 PLAYERS   •   '+g.minutes+' MIN',w/2,610,23,g.ink,'Body');frame(g.color,11)
  }else{
   // Each front is composed as a distinct printed design.
   switch(g.id){
    case 'alibi':{
     R(0,0,w,h,'#292a28');for(let i=-8;i<12;i++)line(i*73,0,i*73+300,h,'#ffffff08',13)
     poly([[0,69],[640,31],[640,280],[0,310]],'#ae392f');title(g.lines,107,113,107,'Boxalibi','#f5e5bc')
     const note=(a,b,rot,n)=>paper(a,b,170,138,rot,()=>{R(-68,-52,136,82,'#313b37');poly([[-52,30],[-52,-5],[-23,-5],[-23,-35],[11,-35],[11,5],[43,5],[43,30]],'#919a85');text(n,0,52,23,'#48392d','Boxalibi')})
     note(135,373,-.21,'EXHIBIT A');note(386,354,.13,'EXHIBIT B')
     line(75,397,429,343,'#cf483c',5);line(429,343,541,492,'#cf483c',5);line(75,397,267,545,'#cf483c',5)
     ;[[75,397],[429,343],[541,492],[267,545]].forEach(([a,b])=>circle(a,b,9,'#c83d32','#5f231d',3))
     paper(260,521,156,126,-.17,()=>{text('?',0,-4,117,'#ac382d','Boxalibi')})
     poly([[365,647],[389,534],[439,491],[463,462],[459,435],[414,417],[443,392],[461,336],[529,334],[552,389],[597,411],[560,435],[558,464],[605,510],[640,556],[640,650]],'#111719','#e6cf9a',5)
     stamp('EVIDENCE',122,598,-.13,'#dcbb82');break}
    case 'defend':{
     R(0,0,w,h,'#f3d89a');poly([[0,30],[640,9],[640,340],[0,299]],'#c7482f')
     const rays=rangeLocal(16);for(let i of rays){let a=i*Math.PI/8;poly([[320,388],[320+Math.cos(a)*850,388+Math.sin(a)*850],[320+Math.cos(a+.09)*850,388+Math.sin(a+.09)*850]],i%2?'#e8b04c':'#f8e9bc')}
     turn(320,162,-.045,()=>{R(-279,-110,558,221,'#b33b2d');text('DEFEND',0,-49,91,'#fff0bf','Boxdefend','center',526);text('THAT!',0,50,120,'#fff0bf','Boxdefend','center',526)})
     for(let i=0;i<4;i++){let a=55+i*146;R(a,391,43,175,'#293d54');R(a-7,380,57,15,'#293d54')}
     poly([[14,379],[320,293],[626,379]],'#293d54');R(12,561,616,33,'#293d54')
     turn(340,468,-.48,()=>{R(-25,-30,50,230,'#68351f');R(-108,-96,216,113,'#4b2920');R(-92,-82,184,85,'#b66432');R(-108,-73,216,22,'#d7a45e');R(-108,-13,216,22,'#d7a45e')});R(185,570,275,30,'#6e3524')
     break}
    case 'sponsor':{
     R(0,0,w,h,'#553069');for(let i=0;i<7;i++)poly([[0,640-i*65],[640,360-i*65],[640,398-i*65],[0,680-i*65]],['#b94e81','#f5aa43','#efdc70','#72c3ad'][i%4])
     R(41,82,558,472,'#201e29');R(52,95,536,446,'#ddc099')
     R(70,116,435,399,'#171f2d');R(83,131,409,370,'#394053')
     for(let i=0;i<7;i++)R(88+i*57,361,57,129,['#f2e2ae','#e4be55','#5dbf99','#a24297','#e96f49','#5451ae','#77a9c8'][i])
     x.save();x.beginPath();x.rect(83,131,409,225);x.clip();text('SECRET',287.5,207,76,'#fff1c7','Boxsponsor','center',370);text('SPONSOR',287.5,294,76,'#fff1c7','Boxsponsor','center',370);x.restore()
     circle(552,170,25,'#8b6b49','#443d2f',7);line(542,157,560,185,'#eee1b9',4);circle(552,238,25,'#a84c39','#443d2f',7)
     for(let i=0;i<7;i++)line(531,308+i*21,574,308+i*21,'#6d5943',7)
     line(225,74,143,15,'#e2c59c',9);line(225,74,322,15,'#e2c59c',9);text('CHANNEL 88',w/2,590,35,'#ffdfc8','Boxsponsor')
     break}
    case 'expert':{
     R(0,0,w,h,'#224d40');frame('#d6b16b',20);frame('#d6b16b',27)
     for(let j=0;j<6;j++)line(41,278+j*46,602,278+j*46,'#e3dfae20',2)
     title(g.lines,101,66,79,'Boxexpert','#eedeb0')
     circle(452,407,110,'#cfaa69','#e9d5a0',7);circle(452,407,94,'#5c7d72')
     poly([[384,367],[407,326],[460,332],[473,369],[441,388],[456,418],[415,446],[390,430]],'#b4bc78')
     poly([[499,339],[530,371],[537,420],[501,462],[476,434],[481,402],[467,381]],'#d5c684')
     line(449,519,449,568,'#e0c48b',13);R(374,566,150,18,'#d3b57e')
     for(let i=0;i<4;i++){let y=553-i*43;R(50+i*12,y,255-i*10,39,['#b15d3f','#627d90','#c3a163','#7f9665'][i]);R(65+i*12,y+6,213-i*10,25,'#e6d6ac');line(74+i*12,y+15,247,y+15,'#b0a483',2)}
     text('F+',104,328,87,'#de8264','Boxexpert');break}
    case 'draw':{
     R(0,0,w,h,'#f4e7ca');for(let i=0;i<17;i++)line(49,44+i*35,614,44+i*35,'#495d7926',2)
     R(0,0,38,h,'#bcab8b');for(let i=0;i<10;i++){circle(37,48+i*60,10,'#635648');x.strokeStyle='#303d42';x.lineWidth=7;x.beginPath();x.ellipse(26,48+i*60,25,12,0,0,Math.PI*2);x.stroke()}
     turn(346,182,-.065,()=>{text('DRAWN',0,-69,123,'#253841','Boxdraw','center',520);text('TOGETHER',0,53,96,'#253841','Boxdraw','center',520)})
     for(let [a,b,col] of [[125,362,'#e2974f'],[208,452,'#cf637c'],[398,394,'#5c9c9e'],[476,482,'#7b65aa']]){
      circle(a,b,45,col);for(let i=0;i<7;i++){let angle=i*2.4;circle(a+Math.cos(angle)*57,b+Math.sin(angle)*57,7+(i%3)*4,col)}}
     turn(425,492,-.78,()=>{poly([[-18,-124],[18,-124],[18,155],[0,200],[-18,155]],'#263d42');R(-18,-118,36,215,'#b87e48');R(-18,95,36,39,'#c1bfae');poly([[-18,135],[18,135],[0,201]],'#e2ae52')})
     break}
    case 'who':{
     R(0,0,w,h,'#552c48');for(let i=0;i<7;i++)paper(65+i*83,70+(i%2)*50,85,61,(i%3-1)*.18,()=>{for(let j=0;j<3;j++)line(-31,-14+j*13,30,-14+j*13,'#a99176',3)})
     paper(324,196,562,234,-.05,()=>{text('WHO SAID',0,-55,91,'#38273d','Boxwho','center',526);text('THAT?',0,53,122,'#38273d','Boxwho','center',526)})
     for(let i=0;i<3;i++){
      let a=130+i*184,b=430+(i===1?-47:20)
      circle(a,b,80,['#f1b9a9','#edcf8b','#b99ad5'][i],'#302339',6);circle(a,b-19,39,'#332637');poly([[a-70,b+65],[a-55,b+27],[a-28,b+4],[a+29,b+4],[a+55,b+27],[a+70,b+65]],'#332637');text('?',a,b-18,61,'#f3d8ab','Display')
     }
     break}
    case 'pitch':{
     R(0,0,w,h,'#244e68');for(let i=0;i<10;i++)line(0,52+i*55,640,52+i*55,'#ffffff10',2)
     poly([[18,58],[622,26],[622,289],[18,324]],'#f0e2bb')
     turn(320,175,-.05,()=>{text('PITCH',0,-62,120,'#245273','Boxpitch');text('PLEASE',0,48,104,'#245273','Boxpitch')})
     for(let i=0;i<6;i++)circle(38+i*115,594-(i%3)*23,72,'#d9dfc7')
     turn(373,420,.75,()=>{poly([[-58,99],[-94,157],[-45,139],[-23,76]],'#d7664b');poly([[58,99],[94,157],[45,139],[23,76]],'#d7664b');poly([[-33,135],[33,135],[16,204],[0,235],[-16,204]],'#f3b247');x.beginPath();x.moveTo(0,-164);x.bezierCurveTo(-65,-93,-64,71,-38,119);x.lineTo(38,119);x.bezierCurveTo(64,71,65,-93,0,-164);x.fillStyle='#f1e5bb';x.fill();circle(0,-23,35,'#497f9d','#183b52',8);R(-38,105,76,20,'#b04b3a')})
     line(52,489,201,370,'#89c7b2',12);line(201,370,287,407,'#89c7b2',12);poly([[247,377],[301,400],[257,430]],'#89c7b2')
     break}
    case 'print':{
     R(0,0,w,h,'#292e2a');frame('#a8884d',22);frame('#a8884d',30);for(let i=0;i<4;i++){let a=i%2?592:23,b=i>1?602:23;R(a,b,23,27,'#d2b66b')}
     title(g.lines,127,88,108,'Boxprint','#e4c77e')
     line(110,288,530,288,'#b79b53',3)
     paper(224,442,229,245,-.16,()=>{text('CONTRACT',0,-94,26,'#443e2e','Boxprint');for(let i=0;i<7;i++)line(-86,-54+i*20,82,-54+i*20,'#a39272',3);circle(52,82,34,'#ae4b3a','#78362b',5)})
     turn(427,442,.31,()=>{R(-29,-148,58,253,'#a08040');R(-22,-145,44,196,'#f0d48d');poly([[-29,105],[29,105],[0,170]],'#d4ba75');line(0,133,0,166,'#453c31',3)})
     R(32,571,576,38,'#64452c');R(258,557,102,64,'#bd9e51');R(275,570,68,35,'#503a28');break}
    case 'scene':{
     R(0,0,w,h,'#44252c');poly([[0,0],[184,0],[107,240],[62,650],[0,650]],'#943c39');poly([[640,0],[456,0],[533,240],[578,650],[640,650]],'#943c39')
     for(let i=0;i<6;i++){line(10+i*22,0,7+i*11,648,'#bb595045',8);line(630-i*22,0,633-i*11,648,'#bb595045',8)}
     paper(320,190,474,232,-.05,()=>{text('THE MISSING',0,-55,64,'#522930','Boxscene','center',446);text('SCENE',0,51,119,'#522930','Boxscene','center',446)})
     circle(433,472,132,'#a9a395','#2b2528',9);circle(433,472,25,'#302b2b');for(let i=0;i<6;i++){const a=i*Math.PI/3;circle(433+Math.cos(a)*79,472+Math.sin(a)*79,30,'#382f32')}
     turn(196,481,-.12,()=>{R(-142,-23,284,137,'#20242c');for(let j=0;j<5;j++)line(-113,-35+j*25,111,-35+j*25,'#e2d6bb',3);R(-142,-103,284,63,'#22252b');for(let i=0;i<5;i++)poly([[-142+i*60,-103],[-120+i*60,-103],[-91+i*60,-40],[-113+i*60,-40]],'#f6e0ba')})
     break}
    case 'time':{
     R(0,0,w,h,'#292544');for(let i=0;i<13;i++)circle(323,349,i*31+31,null,i%3===0?'#9279cc66':'#a989d533',i%3===0?7:2)
     for(let i=0;i<48;i++){let a=i*Math.PI/24;line(320+Math.cos(a)*282,349+Math.sin(a)*282,320+Math.cos(a)*(i%4?294:308),349+Math.sin(a)*(i%4?294:308),'#b99be18c',i%4?2:5)}
     poly([[45,68],[595,43],[595,278],[45,300]],'#362a55')
     turn(320,171,-.055,()=>{text('THE WORST',0,-52,70,'#f0e4ff','Boxtime','center',520);text('TIMELINE',0,50,102,'#f0e4ff','Boxtime','center',520)})
     turn(320,456,-.19,()=>{R(-104,-149,208,24,'#d2aa6f');R(-104,124,208,24,'#d2aa6f');x.beginPath();x.moveTo(-76,-124);x.bezierCurveTo(-76,-41,-24,-31,0,0);x.bezierCurveTo(-24,31,-76,41,-76,124);x.lineTo(76,124);x.bezierCurveTo(76,41,24,31,0,0);x.bezierCurveTo(24,-31,76,-41,76,-124);x.closePath();x.fillStyle='#a28bd66d';x.fill();x.strokeStyle='#d9c4ff';x.lineWidth=7;x.stroke();poly([[-62,-95],[62,-95],[0,-13]],'#de7fb4');poly([[-62,117],[62,117],[0,39]],'#de7fb4');line(0,-12,0,40,'#ffafd6',5)})
     break}
   }
   // Consistent collection imprint, separate from each game's cover design.
   const dark=g.id==='draw'||g.id==='defend'
   R(0,h-39,w,39,dark?'#2c3634':'#171a20')
   text('BOXJACK',65,h-19,23,'#f6e5bc','Display','center',116)
   text(g.genre.toUpperCase(),w/2+40,h-19,19,'#f5e6c7','Body','center',340)
   text('3–8',w-37,h-19,21,'#f5e6c7','Display')
   // A tiny print grain, edge wear and offset trim. No photorealistic asset generation.
   frame('#ffffff30',6)
  }
  // Repeatable microscopic print grain on the packaging only.
  let seed=1723;for(let i=0;i<5500;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const a=seed%w;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const b=seed%h;R(a,b,1+(seed%2),1,i%2?'#ffffff12':'#00000011')}
  return c
 }
 const rangeLocal=n=>Array.from({length:n},(_,i)=>i)
 async function init(){
  await Promise.all(CATALOG.map(g=>document.fonts.load('32px Box'+g.id).catch(()=>{})))
  await document.fonts.ready
  for(let g of CATALOG){let all={front:draw(g),back:draw(g,'back'),spine:draw(g,'spine')};surfaces[g.id]=all;images[g.id]=Object.fromEntries(Object.entries(all).map(([k,v])=>[k,v.toDataURL('image/png')]))}
 }
 return {init,images,surfaces}
})()
