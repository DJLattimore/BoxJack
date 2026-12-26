const $=q=>document.querySelector(q),main=$('main'), params=new URLSearchParams(location.search)
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const colors=['#ff819a','#ffb469','#ffdf50','#a2ed79','#64eadc','#80baff','#c39afa','#ff94ec']
const btn=(cmd,label,off=false)=>`<button data-cmd="${cmd}" ${off?'disabled':''}>${label}</button>`
const face=(i=0)=>mascot(i)
const person=p=>`<span class="person">${face(p.color)}${esc(p.name)}</span>`
const panel=t=>`<section>${t}</section>`
const theme=g=>document.documentElement.style.setProperty('--accent',games[g][2])
let toast
function warn(msg){$('#error').textContent=msg;clearTimeout(toast);toast=setTimeout(()=>$('#error').textContent='',msg.startsWith('Unlocked')?2500:9000)}
function timer(end){
 clearInterval(window.tick)
 let draw=()=>{let el=$('#time');if(el){
  let left=Math.max(0,(end-clock())/1000)
  el.textContent=Math.ceil(left)
  el.style.setProperty('--angle',Math.min(360,left*360/Number(el.dataset.duration))+'deg')
  el.classList.toggle('urgent',left<=5)
 }}
 draw();window.tick=setInterval(draw,200)
}
function confetti(){
 for(let j=0;j<65;j++){
 let a=document.createElement('em')
 a.style.cssText=`left:${Math.random()*99}vw;background:${colors[j%8]};animation-delay:${Math.random()*1.8}s`
 document.body.append(a);setTimeout(()=>a.remove(),5200)
 }
}
function ranking(r){
 let s=r.state
 return keys(r.players).sort((a,b)=>(s.scores?.[b]||0)-(s.scores?.[a]||0))
}
