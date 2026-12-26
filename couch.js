// Pass-and-play uses the same transition reducer as an online host. Each private
// interaction clears its DOM before the next player takes the device.
let couch=false,localMatch=0
function setupTable(g){
 const dialog=document.createElement('dialog')
 dialog.className='tableSetup'
 let names=JSON.parse(localStorage.tableNames||'["","",""]')
 dialog.innerHTML='<button class="dismiss" aria-label="Close">×</button><small>ONE DEVICE · 3–8 PLAYERS</small><h2>'+games[g][0]+'</h2><p>Pass the screen for private turns. No timer while you write or vote.</p><form><div id="participants"></div><div class="qty"><button type="button" id="less">−</button><span></span><button type="button" id="more">+</button></div><button type="submit">Take your seats →</button></form>'
 document.body.append(dialog)
 const fields=$('#participants')
 function count(){
  let n=fields.children.length
  $('.qty span').textContent=n+' players';$('#more').disabled=n>=8;$('#less').disabled=n<=3
 }
 function add(value=''){
  let i=fields.children.length
  fields.insertAdjacentHTML('beforeend','<label>'+crew(i,g)+'<input aria-label="Player '+(i+1)+'" autocomplete="off" placeholder="Player '+(i+1)+'" maxlength="15" value="'+esc(value)+'"></label>')
  count()
 }
 names.forEach(v=>add(v));$('#more').onclick=()=>{add();fields.lastChild.querySelector('input').focus()};$('#less').onclick=()=>{fields.lastChild.remove();count()}
 dialog.querySelector('.dismiss').onclick=()=>dialog.close()
 dialog.onclose=()=>dialog.remove()
 dialog.querySelector('form').onsubmit=async e=>{
  e.preventDefault()
  let values=Array.from(fields.querySelectorAll('input'),(el,i)=>el.value.trim()||'Player '+(i+1))
  if(new Set(values.map(v=>v.toLowerCase())).size!==values.length){fields.querySelector('input').setCustomValidity('Use a different name for each player.');fields.querySelector('input').reportValidity();return}
  localStorage.tableNames=JSON.stringify(values)
  dialog.close();busy=true
  try{await unbox(g)}finally{busy=false}
  couch=true;code='LOCAL';localMatch=Date.now();last=null
  const players={},online={}
  values.forEach((name,i)=>{players['p'+i]={name,seat:''+i,color:i};online['p'+i]=true})
  screen({players,online,state:{game:g,round:0,phase:'lobby',rev:1}})
 }
 dialog.oninput=()=>fields.querySelector('input').setCustomValidity('')
 dialog.showModal()
}
function leaveTable(){
 clearTimeout(auto);clearInterval(window.tick);booth.silence();booth.stopFX()
 couch=false;code='';data=null;last=null;menu()
}
function tableAdvance(cmd){
 clearTimeout(auto)
 advance(data,cmd,clock())
 screen(data)
}
function passTurn(r){
 const s=r.state,g=s.game,writing=s.phase==='answer',dest=writing?r.answers||{}:r.votes?.[s.index]||{}
 // Vary the order to avoid identifying authors by the gap in a seating order.
 if(r.handoffRev!==s.rev){r.handoffRev=s.rev;r.handoff=shuffle(keys(s.active).filter(id=>eligible(r,id)))}
 let todo=r.handoff.filter(id=>!dest[id])
 if(!todo.length){tableAdvance('next');return}
 const id=todo[0],me=r.players[id], [done,total]=progress(r)
 clearInterval(window.tick);window.scrollTo(0,0)
 const label=writing?s.pass?'Finish the handoff':'Private turn':'Private ballot'
 main.innerHTML='<nav><strong class="showID">'+seal(g)+games[g][0]+'</strong>'+btn('menu','Games')+'</nav><div class="passArea"><small>'+label+' · '+(done+1)+' / '+total+'</small><section class="passCard" style="--student:'+colors[me.color]+'">'+turnDots(done,total)+'<div class="token">'+crew(me.color,g)+'</div><small>PASS TO</small><h1>'+esc(me.name)+'</h1><p>Only you should see the next screen.</p><button id="uncover">I’m ready</button></section></div>'
 $('#uncover').onclick=()=>{
  booth.effect('slide');const area=$('.passArea')
  area.innerHTML='<small>'+person(me)+' · '+roundText(s)+'</small><div class="device">'+seal(g)+sets[g][1]+'</div><div id="task"></div>'
  const task=$('#task');requestAnimationFrame(()=>{if(task.isConnected)fitStage()})
  task.onclick=e=>e.stopPropagation()
  let sent=false
  function submit(v){
   if(sent||!task.isConnected)return
   sent=true
   if(writing)(r.answers??={})[id]={...v,rev:s.rev}
   else ((r.votes??={})[s.index]??={})[id]={...v,rev:s.rev}
   sessionStorage.removeItem('extra-'+localMatch+'-'+id)
   task.replaceChildren();booth.effect('stamp')
   passTurn(r)
  }
  if(packs[g])return controller(s,task,submit,{mine:r.mine[id],id,key:localMatch})
  if(writing){
   let fields=g==='who'?['Your answer']:g==='pitch'?['Product name','Description','Slogan']:(s.questions||questions)
   task.innerHTML='<h2>'+esc(s.prompt)+'</h2><form>'+fields.map((x,i)=>'<label>'+esc(x)+'<input required maxlength="'+(i===1?150:90)+'" autocomplete="off" name="'+'abcd'[i]+'"></label>').join('')+'<button>Lock in</button></form>'
   task.querySelector('form').onsubmit=e=>{
    e.preventDefault()
    const obj=Object.fromEntries([...new FormData(e.target)].map(([k,v])=>[k,v.trim()]))
    if(vals(obj).includes(''))return warn('Fill in all the fields.')
    submit(obj)
   }
  }else{
   let choices=g==='alibi'?['yes','no']:(g==='who'?keys(s.active):s.lineup).filter(k=>id!==k)
   let q=g==='who'?'Who wrote “'+esc(s.cards[s.index])+'”?':g==='pitch'?'Pick your favorite':'Do the stories match?'
   task.innerHTML='<h2>'+q+'</h2>'+(g==='alibi'?keys(s.pair).map(k=>panel(person(r.players[k])+vals(Object.fromEntries(['a','b','c','d'].map(j=>[j,r.answers[k][j]]))).map(a=>'<div>'+esc(a)+'</div>').join(''))).join(''):'')+choices.map(k=>btn(k,g==='who'?person(r.players[k]):g==='pitch'?esc(s.products[k].a)+' · '+esc(s.products[k].c):k==='yes'?'Yes · I believe them':'No · Busted!')).join('')
   task.querySelectorAll('button').forEach(b=>b.onclick=()=>submit({pick:b.dataset.cmd}))
  }
 }
}
