/* Firebase room transport for BOXJACK 2.0. All game decisions are host-authoritative.
   The separate roomsV2 path preserves the old game's rooms and rules. */
const firebaseConfig={
 apiKey:"AIzaSyAAh8ISJ03D0a5EyZCe_dPzRKo9a3nYivU",
 authDomain:"boxjack-746ac.firebaseapp.com",
 databaseURL:"https://boxjack-746ac-default-rtdb.firebaseio.com",
 projectId:"boxjack-746ac",
 storageBucket:"boxjack-746ac.firebasestorage.app",
 messagingSenderId:"188191331822",appId:"1:188191331822:web:1cd07f9c860c1069d12aff"
}
const Net=(()=>{
 let db,uid,connecting,offset=0,online=false,detach=[]
 const clock=()=>Date.now()+offset
 const script=src=>new Promise((ok,bad)=>{let e=document.createElement('script');e.src=src;e.onload=ok;e.onerror=()=>bad(Error('Could not load Firebase. Check your internet connection.'));document.head.append(e)})
 async function connect(){
  if(connecting)return connecting
  connecting=(async()=>{
   if(!window.firebase)for(const part of ['app','auth','database'])await script('https://www.gstatic.com/firebasejs/11.10.0/firebase-'+part+'-compat.js')
   if(!firebase.apps.length)firebase.initializeApp(firebaseConfig)
   const auth=firebase.auth()
   await new Promise((ok,bad)=>{let off=auth.onAuthStateChanged(()=>{off();ok()},bad)})
   uid=(auth.currentUser||(await auth.signInAnonymously()).user).uid
   db=firebase.database()
   db.ref('.info/serverTimeOffset').on('value',s=>offset=s.val()||0)
   db.ref('.info/connected').on('value',s=>{online=!!s.val();document.body.classList.toggle('reconnecting',!online)})
   await new Promise((ok,bad)=>{let timeout=setTimeout(()=>{off();bad(Error('Firebase connection timed out.'))},12000);const ref=db.ref('.info/connected'),fn=s=>{if(s.val()){clearTimeout(timeout);off();ok()}};function off(){ref.off('value',fn)}ref.on('value',fn,bad)})
   return uid
  })().catch(e=>{connecting=null;if(e.code==='auth/admin-restricted-operation'||e.code==='auth/operation-not-allowed')throw Error('Enable Anonymous sign-in and new user creation in Firebase Authentication.');throw e})
  return connecting
 }
 const room=code=>db.ref('roomsV2/'+code)
 function listen(ref,fn,bad){ref.on('value',fn,bad);detach.push(()=>ref.off('value',fn))}
 function stop(){detach.splice(0).forEach(fn=>fn())}
 const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ'
 async function create(game){
  await connect()
  for(let j=0;j<5;j++){
   let code=Array.from(crypto.getRandomValues(new Uint8Array(4)),x=>alphabet[x%alphabet.length]).join('')
   try{
    await room(code).set({host:uid,created:firebase.database.ServerValue.TIMESTAMP,state:{game,phase:'lobby',rev:1}})
    return code
   }catch(e){if(j===4)throw Error('Could not create room. Publish the updated database.rules.json in Realtime Database → Rules, then try again.')}
  }
 }
 async function watchHost(code,onRoom,onError){
  stop();await connect()
  listen(room(code),s=>onRoom(s.val()),onError)
 }
 async function join(code,name,color){
  await connect()
  let ref=room(code),self=await ref.child('players/'+uid).once('value')
  if(self.exists())return
  name=name.trim().replace(/[^A-Za-z0-9_]/g,'_').slice(0,15)
  if(!name)throw Error('Enter a nickname.')
  for(let i=0;i<8;i++){
   try{await ref.update({['players/'+uid]:{name,color,seat:String(i)},['names/'+name.toLowerCase()]:uid,['seats/'+i]:uid});return}
   catch(e){if(!String(e).toLowerCase().includes('permission'))throw e}
  }
  throw Error('No available seat. Check the room code, choose a unique name and join before the game starts.')
 }
 async function isJoined(code){await connect();return (await room(code).child("players/"+uid).once("value")).exists()}
 async function watchPlayer(code,fn,bad){
  stop();await connect()
  const ref=room(code),snapshot={}
  for(let [key,path] of [['state','state'],['players','players'],['online','online'],['task','tasks/'+uid],['action','actions/'+uid]]){
   listen(ref.child(path),s=>{snapshot[key]=s.val();fn(snapshot)},bad)
  }
  const on=db.ref('.info/connected')
  listen(on,async s=>{
   if(s.val())try{const presence=ref.child('online/'+uid);await presence.onDisconnect().remove();await presence.set(true)}catch(e){bad(e)}
  },bad)
 }
 async function send(code,rev,payload){
  if(!online)throw Error('Reconnecting. Wait a moment, then try again.')
  const data=JSON.stringify(payload)
  if(data.length>30000)throw Error('Response is too long.')
  await room(code).child('actions/'+uid).set({rev,payload:data})
 }
 async function hostCommand(code,expected,command,game){
  if(!online)throw Error('Reconnecting…')
  let fixedNow=clock(),seed=crypto.getRandomValues(new Uint32Array(1))[0]
  const result=await room(code).transaction(r=>{
   if(!r||r.host!==uid||r.state?.rev!==expected)return
   if(command==='start'){
    if(r.state.phase!=='lobby')return
    const players=Object.entries(r.players||{}).filter(([id])=>r.online?.[id]===true)
    if(players.length<3)return
    // Engine start receives only present players, while the room retains inactive seats.
    const live={...r,players:Object.fromEntries(players)}
    BJEngine.start(live,fixedNow,seed)
    r.engine=live.engine;r.state=live.state;r.tasks=live.tasks;delete r.actions
   }else if(command==='next'){if(r.state.phase!=='play')return;BJEngine.next(r,fixedNow)}
   else if(command==='lobby'){r.state={game:game||r.state.game,phase:'lobby',rev:r.state.rev+1};delete r.tasks;delete r.actions;delete r.engine}
   else return
   return r
  },undefined,false)
  if(!result.committed)throw Error('The room changed or there are fewer than three connected players. Try again.')
 }
 async function close(code){await room(code).remove();stop()}
 async function leave(code){if(uid&&db)try{const ref=room(code).child('online/'+uid);await ref.onDisconnect().cancel();await ref.remove()}catch{}stop()}
 return {connect,create,watchHost,join,isJoined,watchPlayer,send,hostCommand,close,leave,stop,clock,get uid(){return uid}}
})()
