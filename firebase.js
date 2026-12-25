// BOXJACK web app. SDK loading and initialization are handled by connect().
const firebaseConfig = {
  apiKey: "AIzaSyAAh8ISJ03D0a5EyZCe_dPzRKo9a3nYivU",
  authDomain: "boxjack-746ac.firebaseapp.com",
  databaseURL: "https://boxjack-746ac-default-rtdb.firebaseio.com",
  projectId: "boxjack-746ac",
  storageBucket: "boxjack-746ac.firebasestorage.app",
  messagingSenderId: "188191331822",
  appId: "1:188191331822:web:1cd07f9c860c1069d12aff",
  measurementId: "G-QGZ3V2NRTJ"
}
let db,uid,room,offset=0,connected=false,connecting
const clock=()=>Date.now()+offset
async function connect(){
 if(connecting)return connecting
 connecting=(async()=>{
 if(!firebaseConfig.databaseURL)throw Error('Firebase setup needed. Add your web config in firebase.js and publish database.rules.json. See README.md.')
 for(let part of ['app','auth','database'])await new Promise((ok,bad)=>{
  let tag=document.createElement('script')
  tag.src='https://www.gstatic.com/firebasejs/11.10.0/firebase-'+part+'-compat.js'
  tag.onload=ok;tag.onerror=()=>bad(Error('Cannot load Firebase. Check your internet connection.'))
  document.head.append(tag)
 })
 firebase.initializeApp(firebaseConfig)
 const auth=firebase.auth()
 await new Promise((ok,bad)=>{let stop=auth.onAuthStateChanged(()=>{stop();ok()},bad)})
 uid=(auth.currentUser||(await auth.signInAnonymously()).user).uid
 db=firebase.database()
 db.ref('.info/serverTimeOffset').on('value',v=>offset=v.val()||0)
 db.ref('.info/connected').on('value',v=>{
  connected=v.val()
  document.querySelector('#offline').hidden=connected
 })
 })()
 return connecting
}
const at=code=>db.ref('rooms/'+code)
async function create(game){
 await connect()
 for(let i=0;i<5;i++){
  let code=Array.from(crypto.getRandomValues(new Uint8Array(4)),x=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[x%24]).join('')
  try{
   await at(code).set({host:uid,created:firebase.database.ServerValue.TIMESTAMP,state:{game,phase:'lobby',rev:1,round:0}})
   return code
  }catch(e){if(i===4)throw Error('Room creation failed. Check Firebase rules and anonymous sign-in.')}
 }
}
async function join(code,name,color){
 await connect()
 room=at(code)
 let self=await room.child('players/'+uid).once('value')
 if(!self.exists()){
  if(!name)throw Error('Enter your nickname to join.')
  for(let seat of shuffle('01234567')){
   try{
    await room.update({['players/'+uid]:{name,color,seat},['names/'+name.toLowerCase()]:uid,['seats/'+seat]:uid})
    return
   }catch(e){if(!String(e).toLowerCase().includes('permission'))throw e}
  }
  throw Error('Check the code and try a unique name. The lobby must be open with an empty seat. Use a separate phone from the host.')
 }
}
function presence(){
 let me=room.child('online/'+uid)
 db.ref('.info/connected').on('value',async snap=>{
  if(snap.val())try{await me.onDisconnect().remove();await me.set(true)}catch{warn('Room closed or connection lost.')}
 })
}
async function transition(rev,cmd){
 if(!connected)throw Error('Reconnecting…')
 await room.transaction(r=>{
  if(!r||r.host!==uid||r.state.rev!==rev)return
  advance(r,cmd,clock())
  return r
 },undefined,false)
}
function send(path,value){return room.child(path+'/'+uid).set(value)}
