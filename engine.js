/* BOXJACK 2.0 — independent game reducers.
   The host owns engine and all task state. Players receive only state and their private task.
   No player-supplied HTML or executable content enters these reducers. */
;(function(root){
const C=typeof require==='function'?require('./catalog.js'):{CATALOG,byId,PALETTE}
const D=typeof require==='function'?require('./content.js'):{CASES,LAWS,SHOWS,QUIZ,DRAW_GOALS,COMMISSIONS,PERSONAL,COMPONENTS,MARKETS,SURPRISES,CONTRACTS,EVENTS,MOVIES,INTERVENTIONS,ERAS,STAT_NAMES}
const catalogById=C.byId,palette=C.PALETTE
const keys=o=>Object.keys(o||{}),val=o=>Object.values(o||{}),clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const str=(v,n=120)=>typeof v==='string'?v.trim().slice(0,n):''
const copy=o=>JSON.parse(JSON.stringify(o))
function rand(e){e.seed=(Math.imul(e.seed,1664525)+1013904223)>>>0;return e.seed/4294967296}
function sh(e,a){let r=[...a];for(let i=r.length-1;i>0;i--){let j=Math.floor(rand(e)*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r}
const range=n=>Array.from({length:n},(_,i)=>i)
const opt=(v,t,sub)=>({v:String(v),t:String(t),...(sub?{sub:String(sub)}:{})})
const opts=a=>a.map((x,i)=>opt(i,x))
const select=(id,label,options)=>({id,label,kind:'choice',options:options.map(o=>typeof o==='string'?opt(o,o):o)})
const text=(id,label,max=90)=>({id,label,kind:'text',max})
const number=(id,label,min,max,step=1)=>({id,label,kind:'number',min,max,step})
const multi=(id,label,options,max,min=1)=>({id,label,kind:'multi',options,max,min})
const alloc=(id,label,options,budget)=>({id,label,kind:'alloc',options,budget})
const task=(title,detail,fields,extra={})=>({title,detail,fields,...extra})
const card=(title,body,foot='',tone='')=>({title,body,foot,tone})
const view=(kind,items=[],extra={})=>({kind,items,...extra})
function normalize(t,raw){
 if(!t)return {}
 const out={}
 for(const f of t.fields||[]){
  let v=raw?.[f.id]
  const ids=(f.options||[]).map(x=>x.v)
  if(f.kind==='choice')out[f.id]=ids.includes(String(v))?String(v):ids[0]||''
  else if(f.kind==='text')out[f.id]=str(v,f.max)||''
  else if(f.kind==='number'){let n=Number(v);out[f.id]=clamp(Number.isFinite(n)?f.min+Math.round((n-f.min)/f.step)*f.step:f.min,f.min,f.max)}
  else if(f.kind==='multi'){let a=Array.isArray(v)?[...new Set(v.map(String).filter(x=>ids.includes(x)))].slice(0,f.max):[];for(let x of ids)if(a.length<f.min&&!a.includes(x))a.push(x);out[f.id]=a}
  else if(f.kind==='alloc'){let n=f.budget;out[f.id]={};for(let id of ids){let k=clamp(Math.floor(Number(v?.[id])||0),0,n);out[f.id][id]=k;n-=k}}
  else if(f.kind==='order'){let a=Array.isArray(v)?[...new Set(v.map(String).filter(x=>ids.includes(x)))]:[];out[f.id]=[...a,...ids.filter(x=>!a.includes(x))]}
  else if(f.kind==='draw'){out[f.id]=Array.isArray(v)?v.slice(0,f.limit).map(p=>Array.isArray(p)?p.slice(0,100).filter(x=>Array.isArray(x)&&x.length===2&&x.every(Number.isFinite)).map(([x,y])=>[Math.round(clamp(x,0,600)),Math.round(clamp(y,0,400))]):[]).filter(p=>p.length>0):[]}
 }
 if(t.researchRemove&&out.research==='use'&&t.researchRemove.includes(out.answer)){const answer=t.fields.find(f=>f.id==='answer');out.answer=answer.options.find(o=>!t.researchRemove.includes(o.v))?.v||out.answer}
 return out
}
function parseAction(a,rev){if(a?.rev!==rev||typeof a.payload!=='string'||a.payload.length>30000)return null;try{let o=JSON.parse(a.payload);return o&&typeof o==='object'?o:null}catch{return null}}
function simulate(t,e){
 const raw={}
 for(const f of t.fields||[]){
  let options=f.options||[]
  if(f.kind==='choice')raw[f.id]=options[Math.floor(rand(e)*options.length)]?.v
  if(f.kind==='text')raw[f.id]=f.label.toLowerCase().includes('name')?'Turbo Waffle '+Math.floor(rand(e)*99):['A very suspicious toaster','A tremendous inconvenience','A bad haircut on Mars','A surprisingly small dinosaur'][Math.floor(rand(e)*4)]
  if(f.kind==='number')raw[f.id]=f.min+Math.floor(rand(e)*(1+(f.max-f.min)/f.step))*f.step
  if(f.kind==='multi')raw[f.id]=sh(e,options).slice(0,f.max).map(x=>x.v)
  if(f.kind==='alloc'){raw[f.id]={};let n=f.budget;for(let x of sh(e,options)){let k=Math.floor(rand(e)*(n+1));raw[f.id][x.v]=k;n-=k}}
  if(f.kind==='order')raw[f.id]=sh(e,options).map(x=>x.v)
  if(f.kind==='draw')raw[f.id]=[[[60+Math.floor(rand(e)*280),60],[100,160],[180,60],[230,160],[60,60]],[[120,100],[140,130],[150,110]]]
 }
 return normalize(t,raw)
}
function context(r,now){
 const e=r.engine,s=r.state,ids=e.ids,all=fn=>Object.fromEntries(ids.map((id,i)=>[id,fn(id,i)]))
 const name=id=>r.players[id]?.name||'Unknown'
 const add=(id,n)=>{if(ids.includes(id)&&Number.isFinite(n))e.scores[id]=Math.round((e.scores[id]||0)+n)}
 const has=id=>!!parseAction(r.actions?.[id],s.rev)
 const phase=(step,title,detail,visual,tasks={},seconds=40,chapter='')=>{
  e.step=step
  const rev=(s.rev||0)+1, required=keys(tasks)
  r.state={game:s.game,phase:'play',rev,title,detail,view:visual,required:Object.fromEntries(required.map(id=>[id,true])),deadline:required.length&&seconds?now+seconds*1000:0,chapter:chapter||e.chapter||'',score:{...e.scores},started:e.started}
  // Firebase drops empty objects. All consumers tolerate absent maps.
  r.tasks=Object.fromEntries(required.map(id=>[id,{...tasks[id],rev}]))
  delete r.actions
 }
 const finish=(title,detail,visual)=>{r.state={game:s.game,phase:'over',rev:s.rev+1,title,detail,view:visual,score:{...e.scores},started:e.started};delete r.tasks;delete r.actions}
 return {r,e,s,ids,all,name,add,has,phase,finish,shuffle:a=>sh(e,a),pick:a=>a[Math.floor(rand(e)*a.length)]}
}
function start(r,now,seed=Date.now()){
 const ids=keys(r.players).filter(id=>r.online?.[id]!==false).slice(0,8)
 if(ids.length<3)throw Error('At least three players are required.')
 if(!catalogById[r.state.game])throw Error('Choose a game first.')
 r.engine={ids,seed:seed>>>0,started:now,scores:Object.fromEntries(ids.map(id=>[id,0])),step:'',chapter:''}
 games[r.state.game].start(context(r,now))
 return r
}
function next(r,now){
 if(r.state.phase!=='play')return r
 const c=context(r,now),a={}
 for(const id of keys(r.tasks)){a[id]=normalize(r.tasks[id],parseAction(r.actions?.[id],r.state.rev)||{})}
 games[r.state.game].next(c,a)
 return r
}
function ready(r){return keys(r.state.required).every(id=>!!parseAction(r.actions?.[id],r.state.rev))}
function winners(c){let high=Math.max(...val(c.e.scores));return c.ids.filter(id=>c.e.scores[id]===high).map(c.name).join(' & ')}
const games={}
// THE ALIBI — a clue-driven investigation. Private role assignments rotate.
games.alibi={
 start(c){c.e.deck=c.shuffle(range(D.CASES.length));c.e.round=0;this.case(c)},
 case(c){
  let {e,ids,phase,all,name}=c;e.round++;e.case=e.deck[e.round-1];e.chapter='Case '+e.round+' / 3'
  const k=D.CASES[e.case],sus=[ids[(e.round-1)%ids.length],ids[e.round%ids.length]]
  e.sus=sus
  const investigators=ids.filter(id=>!sus.includes(id))
  const tasks=Object.fromEntries(investigators.map(id=>[id,task('Pursue a lead','Your search reveals one piece of the real timeline. Choose carefully.',[select('lead','Search location',opts(k[2]))])]))
  phase('search',k[0],k[1]+' Investigators, choose a lead. The suspects are '+sus.map(name).join(' and ')+'.',view('evidence',k[2].map((q,i)=>card('Lead '+(i+1),q,'Sealed'))),{...tasks},30)
 },
 next(c,a){
  let {e,ids,phase,all,name,add,has,shuffle,finish}=c,k=D.CASES[e.case],sus=e.sus,invest=ids.filter(id=>!sus.includes(id))
  if(e.step==='search'){
   e.leads=[...new Set(val(a).map(x=>+x.lead))]
   let tasks={}
   sus.forEach((id,i)=>{
    const known=[i,(i+1)%3]
    tasks[id]=task('Your private alibi','Your partner received different notes. The investigators have opened '+e.leads.length+' lead(s). Coordinate by instinct. Your cover story should match the other suspect and the evidence.',k[2].map((q,j)=>select('q'+j,q,opts(k[3][j]))),{clues:known.map(j=>k[2][j]+' — '+k[3][j][k[4][j]])})
   })
   phase('statements','Separate interrogation',sus.map(name).join(' & ')+' must reconstruct the same story independently.',view('evidence',e.leads.map(i=>card('Lead '+(i+1),k[5][i],'Recovered evidence'))),tasks,55)
  }else if(e.step==='statements'){
   e.claims=sus.map(id=>range(3).map(j=>+(a[id]?.['q'+j]||0)))
   // The investigators can challenge a specific claim against the public evidence or compare suspects.
   e.conflicts=range(3).filter(j=>e.claims[0][j]!==e.claims[1][j]||e.leads.includes(j)&&e.claims.some(x=>x[j]!==k[4][j]))
   const items=range(3).map(j=>card(k[2][j],sus.map((id,i)=>name(id)+': '+k[3][j][e.claims[i][j]]).join('\n'),e.leads.includes(j)?k[5][j]:'No verified evidence'))
   const choices=range(3).map(j=>opt(j,k[2][j])).concat(opt('clear','Their story holds'))
   phase('cross','Cross-examination','Investigators, cite the detail that contradicts another statement or recovered evidence.',view('evidence',items),Object.fromEntries(invest.map(id=>[id,task('Challenge one detail','You earn points only when your accusation identifies an actual contradiction.',[select('claim','Challenge',choices)])])),35)
  }else if(e.step==='cross'){
   const correct=invest.filter(id=>has(id)&&(a[id].claim==='clear'?!(e.conflicts||[]).length:(e.conflicts||[]).includes(+a[id].claim)))
   correct.forEach(id=>add(id,220))
   const caught=invest.filter(id=>has(id)&&(e.conflicts||[]).includes(+a[id].claim)).length>0
   sus.forEach(id=>add(id,(caught?60:240)+range(3).filter(i=>e.claims[0][i]===e.claims[1][i]).length*40))
   phase('verdict',caught?'CASE CRACKED':'ALIBI HOLDS',caught?'The investigators found a contradiction.':'The suspects got through the interrogation.',view('verdict',range(3).map(i=>card(k[2][i],k[3][i][k[4][i]],(e.conflicts||[]).includes(i)?'Contradiction':'Verified timeline',(e.conflicts||[]).includes(i)?'bad':'good')),{stamp:caught?'BUSTED':'CLEARED'}),{},0)
  }else if(e.round<3)this.case(c)
  else finish('Case closed',winners(c)+' take the detective honors.',view('winner'))
 }
}
// DEFEND THAT — pick evidence, build a legal argument, counter the other side.
const TACTICS=['Logic','Emotion','Technicality'],COUNTER=['Technicality','Logic','Emotion']
games.defend={
 start(c){c.e.round=0;c.e.deck=c.shuffle(range(D.LAWS.length));this.case(c)},
 case(c){
  const {e,ids,all,phase,name}=c;e.round++;e.chapter='Hearing '+e.round+' / 2';e.law=e.deck[e.round-1];e.sides=Object.fromEntries(ids.map((id,i)=>[id,(i+e.round)%2?'Defense':'Prosecution']))
  const l=D.LAWS[e.law]
  phase('draft',l[0],'Judge Biscuit has entered the courtroom. Pick an exhibit, then build the argument.',view('court',[card('Prosecution',ids.filter(id=>e.sides[id]==='Prosecution').map(name).join(' · ')),card('Defense',ids.filter(id=>e.sides[id]==='Defense').map(name).join(' · '))]),all(id=>task(e.sides[id],'Choose your exhibit and approach. Prepare to deliver the argument in the room.',[select('exhibit','Exhibit',opts(l.slice(1))),select('tactic','Argument tactic',opts(TACTICS)),text('line','Optional opening line',180)])),50)
 },
 present(c){
  const {e,ids,name,phase}=c,id=ids[e.speaker],v=e.briefs[id],l=D.LAWS[e.law],other=ids.filter(x=>e.sides[x]!==e.sides[id])
  const tasks=Object.fromEntries(other.map(x=>[x,task('Objection!','Listen to the argument. Logic counters emotion, emotion counters technicality, technicality counters logic. Your objection will be judged against the hidden tactic.',[select('counter','Deploy an objection',opts(TACTICS))])]))
  tasks[id]=task('Your opening statement','Speak to the room for up to 30 seconds. Use the exhibit and respond to objections. Or submit your written brief.',[text('final','Optional closing line',180)])
  phase('present',name(id)+' takes the stand',e.sides[id]+' · '+l[0],view('court',[card('Exhibit '+(+v.exhibit+1),l[+v.exhibit+1]),card('Opening brief',v.line||'Deliver your argument aloud.'),card('Counsel’s instruction','Make the evidence work for your side.')],{speaker:name(id)}),tasks,45)
 },
 next(c,a){
  const {e,ids,add,name,phase,finish,has}=c
  if(e.step==='draft'){e.briefs=a;e.speaker=0;this.present(c)}
  else if(e.step==='present'){
   let id=ids[e.speaker],v=e.briefs[id],t=TACTICS[+v.tactic],winning=ids.filter(k=>k!==id&&a[k]?.counter!=null&&has(k)&&TACTICS[+a[k].counter]===COUNTER[+v.tactic])
   winning.forEach(k=>add(k,140));add(id,has(id)?180+Math.max(0,120-winning.length*60):0)
   phase('ruling',winning.length?'Objection sustained':'Objection overruled',name(id)+' argued with '+t.toLowerCase()+'.',view('verdict',[card('Closing argument',a[id]?.final||v.line||'Presented to the court'),card('Successful objections',winning.map(name).join(', ')||'None')],{stamp:winning.length?'SUSTAINED':'OVERRULED'}),{},0)
  }else{
   e.speaker++
   if(e.speaker<ids.length)this.present(c)
   else if(e.round<2)this.case(c)
   else finish('Court adjourned',winners(c)+' win the case.',view('winner'))
  }
 }
}
// SECRET SPONSOR — contracts pay for influencing live group decisions.
games.sponsor={
 start(c){c.e.round=0;c.e.deck=c.shuffle(range(D.SHOWS.length));this.show(c)},
 show(c){
  const {e,ids,all,phase,shuffle}=c;e.round++;e.chapter='Broadcast '+e.round+' / 2';e.show=e.deck[e.round-1];e.slot=0;e.outcomes=[]
  const show=D.SHOWS[e.show]
  e.contract=all((id,i)=>({a:i%3,b:(i+1)%3,va:(i+e.round)%3,vb:(Math.floor(i/3)+i+1)%3,earned:0}))
  phase('deal',show[0],'You are all guests on a talk show. Read your private contract before the cameras turn on.',view('broadcast',[card('Tonight on Channel 88',show[0]),card('Rules of the broadcast','Talk freely. Persuade the room to pick your sponsored outcomes. Keep your sponsor secret.')]),all(id=>{let o=e.contract[id];return task('Your secret deal','Each target earns $350 if the group picks it and someone else supported it.',[select('ready','Contract received',[opt('yes','I’m ready')])],{clues:[show[o.a+1][0]+': '+show[o.a+1][1][o.va],show[o.b+1][0]+': '+show[o.b+1][1][o.vb]]})}),30)
 },
 decision(c){
  const {e,all,phase}=c,show=D.SHOWS[e.show],slot=e.slot,f=show[slot+1]
  phase('decision','On air: '+f[0],show[0]+' Discuss it out loud, then commit to a group choice.',view('broadcast',f[1].map(x=>card('Option',x)),{list:e.outcomes}),all(id=>{const o=e.contract[id];return task('Keep it subtle','Speak to the room, then vote for the option you want. Your sponsor remains hidden.',[select('choice','Your recommendation',opts(f[1]))],{clues:[show[o.a+1][0]+': '+show[o.a+1][1][o.va],show[o.b+1][0]+': '+show[o.b+1][1][o.vb]]})}),40)
 },
 next(c,a){
  const {e,ids,all,phase,add,name,has,finish,pick}=c,show=D.SHOWS[e.show]
  if(e.step==='deal')this.decision(c)
  else if(e.step==='decision'){
   let counts=[0,0,0];ids.filter(has).forEach(id=>counts[+a[id].choice]++)
   const top=Math.max(...counts),win=pick(range(3).filter(i=>counts[i]===top)),f=show[e.slot+1]
   ids.forEach(id=>{let o=e.contract[id];if((o.a===e.slot&&o.va===win||o.b===e.slot&&o.vb===win)&&ids.some(x=>x!==id&&has(x)&&+a[x].choice===win)){o.earned+=350;add(id,350)}})
   ;(e.outcomes??=[]).push(f[0]+': '+f[1][win])
   phase('commercial','That’s a wrap on '+f[0],f[1][win]+' wins the group decision.',view('broadcast',f[1].map((x,i)=>card(x,counts[i]+' suggestions','',i===win?'good':'')),{list:e.outcomes}),{},0)
  }else if(e.step==='commercial'){
   if(++e.slot<3)return this.decision(c)
   phase('expose','Expose the sponsor','Choose a rival and the specific sponsored option you believe they were promoting.',view('broadcast',e.outcomes.map(x=>card('The group chose',x))),all(id=>task('Make an accusation','A correct accusation earns $400. A wrong one costs $150. You may pass.',[select('person','Who was paid?',[opt('pass','Pass'),...ids.filter(x=>x!==id).map(x=>opt(x,name(x)))]),select('target','Which objective?',show.slice(1).flatMap((f,j)=>f[1].map((x,k)=>opt(j+'-'+k,f[0]+': '+x))))])),35)
  }else if(e.step==='expose'){
   ids.filter(has).forEach(id=>{let v=a[id],o=e.contract[v.person];if(o&&v.person!==id)add(id,[o.a+'-'+o.va,o.b+'-'+o.vb].includes(v.target)?400:-150)})
   phase('paid','Sponsored content revealed','Every contract is now public.',view('broadcast',ids.map(id=>{const o=e.contract[id];return card(name(id),show[o.a+1][1][o.va]+' + '+show[o.b+1][1][o.vb],'$'+o.earned+' contract revenue')})),{},0)
  }else if(e.round<2)this.show(c)
  else finish('Off the air',winners(c)+' win the broadcast.',view('winner'))
 }
}
// QUESTIONABLE EXPERT — real questions, specialties, research, wagers and a practical exam.
const CATS=['Science','World','Culture','Logic']
games.expert={
 start(c){let {e,all,phase}=c;e.tokens=all(()=>1);e.special={};e.question=0;e.deck=c.shuffle(range(D.QUIZ.length)).slice(0,9);e.chapter='Enrollment';phase('enroll','Choose your major','Research tokens and specialist bonuses can turn the tide.',view('chalk',CATS.map(x=>card(x,'Research field'))),all(()=>task('Enroll','Correct answers in your subject earn an extra 100 points.',[select('major','Your expertise',CATS)])),30)},
 ask(c){
  const {e,all,phase}=c,q=D.QUIZ[e.deck[e.question]],last=e.question===8
  e.chapter=last?'Final exam':'Question '+(e.question+1)+' / 9'
  const order=c.shuffle(range(4));e.order=order
  phase('question',q[1],q[0]+(last?' · final double credit':''),view('quiz',order.map((k,i)=>card('ABCD'[i],q[2][k])),{index:e.question+1}),all(id=>task('Confidence wager','Pick an answer and how much credit you are prepared to risk.',[...(e.tokens[id]>0?[select('research','Research token',[opt('save','Save token'),opt('use','Spend one · eliminate two answers')])]:[]),select('answer','Answer',order.map(k=>opt(k,q[2][k]))),select('stake','Wager',[opt(50,'50 · safe'),opt(100,'100 · standard'),opt(200,'200 · bold')])],{clues:['Major: '+e.special[id],'Research tokens: '+e.tokens[id]],...(e.tokens[id]>0?{researchRemove:order.filter(k=>k!==q[3]).slice(0,2).map(String),note:'Spend a token to cross out two incorrect answers and halve a wrong-answer penalty. Once revealed, the token is committed.'}:{})})),last?22:30)
 },
 next(c,a){
  const {e,all,ids,phase,has,add,finish}=c
  if(e.step==='enroll'){e.special=all(id=>a[id].major);this.ask(c)}
  else if(e.step==='question'){
   const q=D.QUIZ[e.deck[e.question]],correct=[]
   ids.filter(has).forEach(id=>{const v=a[id],ok=+v.answer===q[3],w=+v.stake,use=v.research==='use'&&e.tokens[id]>0,scale=e.question===8?2:1;if(use)e.tokens[id]--;if(ok){correct.push(id);e.tokens[id]=Math.min(4,e.tokens[id]+1);add(id,(w+(e.special[id]===q[0]?100:0))*scale)}else add(id,-Math.round(w*(use?.5:1)))})
   e.missed=ids.filter(id=>!correct.includes(id))
   phase('graded','Answer: '+q[2][q[3]],q[4],view('chalk',[card('Correct experts',correct.map(c.name).join(' · ')||'Nobody'),card('Research credits',ids.map(id=>c.name(id)+': '+e.tokens[id]).join('\n'))]),{},0)
  }else if(e.step==='graded'){
   if(e.question===3||e.question===6){
    const seq=c.shuffle(['Triangle','Square','Circle','Diamond']).slice(0,4)
    e.sequence=seq
    phase('memorize','Practical exam','Remember this sequence. A challenge follows when the board is erased.',view('quiz',seq.map((x,i)=>card(String(i+1),x))),{},0)
   }else if(++e.question<9)this.ask(c)
   else finish('Graduation day',winners(c)+' graduate with questionable honors.',view('winner'))
  }else if(e.step==='memorize'){
   phase('practical','The board has been erased','Reconstruct the four items in order from memory.',view('chalk',[card('Practical exam','Rebuild the sequence on your phone.')]),all(id=>task('Memory practical','Use the arrows to put the shapes in the correct order.',[{id:'sequence',label:'Sequence',kind:'order',options:c.shuffle(e.sequence).map(x=>opt(x,x))}])),20)
  }else if(e.step==='practical'){
   let results=ids.map(id=>{let n=has(id)?a[id].sequence.filter((x,i)=>x===e.sequence[i]).length:0;add(id,n*55);return card(c.name(id),n+' / 4 correct')})
   phase('practicalDone','Practical results',e.sequence.join(' → '),view('chalk',results),{},0)
  }else{e.question++;this.ask(c)}
 }
}
// DRAWN TOGETHER — shared cumulative stroke data, limited strokes and private objectives.
games.draw={
 start(c){c.e.round=0;c.e.commissions=c.shuffle(D.COMMISSIONS);c.e.goalDeck=c.shuffle(D.DRAW_GOALS);this.mural(c)},
 mural(c){
  const {e,ids,all,phase}=c;e.round++;e.chapter='Mural '+e.round+' / 2';e.goal=all((id,i)=>e.goalDeck[(e.round-1)*8+i]);e.layers=[];e.turn=0
  phase('brief','Commission: '+e.commissions[e.round-1],'One canvas. Everyone receives a different secret thing to add. Earlier strokes cannot be erased.',view('canvas',[],{layers:[]}),all(id=>task('Your assignment','Keep this hidden from the gallery until the critic round.',[select('ready','Ready to paint',[opt('yes','Ready')])],{clues:[e.goal[id]]})),25)
 },
 turn(c){
  const {e,ids,phase,name}=c,id=ids[e.turn],color=palette[e.turn%8]
  phase('paint',name(id)+' has the brush',e.commissions[e.round-1]+' · '+(e.turn+1)+' / '+ids.length+' artists',view('canvas',[],{layers:e.layers}),{[id]:task('Add your secret object','Use up to '+(e.round===2?9:12)+' strokes. You cannot erase another artist’s work.',[{id:'ink',label:'Shared drawing',kind:'draw',color,limit:e.round===2?9:12,layers:e.layers}],{clues:[e.goal[id]]})},55)
 },
 next(c,a){
  const {e,ids,phase,name,all,add,has,finish,shuffle}=c
  if(e.step==='brief')this.turn(c)
  else if(e.step==='paint'){
   const id=ids[e.turn],paths=a[id]?.ink||[]
   ;(e.layers??=[]).push({id,name:name(id),color:palette[e.turn%8],paths});if(paths.length)add(id,60)
   if(++e.turn<ids.length)this.turn(c)
   else{
    e.choices=all((id,i)=>{const artist=ids[(i+1)%ids.length],answer=e.goal[artist];return shuffle([answer,...shuffle(D.DRAW_GOALS.filter(x=>x!==answer)).slice(0,2)])})
    phase('critic','Gallery walk','Identify what another artist secretly tried to add. The artist’s color is shown on your phone.',view('canvas',[],{layers:e.layers}),all((id,i)=>{const artist=ids[(i+1)%ids.length];return task('Identify the artwork','Look for '+name(artist)+'’s strokes in the canvas.',[select('guess','What did '+name(artist)+' add?',e.choices[id])],{swatch:palette[(i+1)%ids.length]})}),40)
   }
  }else if(e.step==='critic'){
   ids.forEach((id,i)=>{const artist=ids[(i+1)%ids.length];if(has(id)&&a[id].guess===e.goal[artist]&&(e.layers||[])[i===ids.length-1?0:i+1]?.paths?.length){add(id,180);add(artist,180)}})
   phase('gallery','The assignments are revealed',e.commissions[e.round-1],view('canvas',ids.map(id=>card(name(id),e.goal[id])),{layers:e.layers}),{},0)
  }else if(e.round<2)this.mural(c)
  else finish('The exhibition opens',winners(c)+' receive the critics’ award.',view('winner'))
 }
}
// WHO SAID THAT? — personal preference profiles, verified predictions, memory.
games.who={
 start(c){
  const {e,all,phase}=c;e.deck=c.shuffle(range(D.PERSONAL.length)).slice(0,4);e.turn=0;e.chapter='Confession booth'
  phase('profile','A little about yourself','Choose your real answers. There is no correct answer until your friends start predicting.',view('gossip',[card('Your profile','Four private choices. Your friends will see only the answers revealed during the show.')]),all(()=>task('Private profile','Answer honestly or pick whatever best represents your character tonight.',e.deck.map((k,i)=>select('q'+i,D.PERSONAL[k][0],opts(D.PERSONAL[k][1]))))),60)
 },
 predict(c){
  const {e,ids,phase,name}=c,n=e.turn,id=ids[n%ids.length],q=Math.floor(n/ids.length)%4,p=D.PERSONAL[e.deck[q]],others=ids.filter(x=>x!==id)
  e.target=id;e.q=q;e.chapter='Friendship test '+(n+1)+' / '+ids.length*2
  phase('predict',name(id)+' would choose…',p[0],view('gossip',p[1].map((x,i)=>card('ABCD'[i],x)),{speaker:name(id)}),Object.fromEntries(others.map(x=>[x,task('Predict '+name(id),'Make a prediction using what you know about your friend.',[select('guess',p[0],opts(p[1])),select('wager','Confidence',[opt(100,'100 · maybe'),opt(200,'200 · definitely')])])])),25)
 },
 next(c,a){
  const {e,ids,all,phase,add,has,finish,name}=c
  if(e.step==='profile'){e.profiles=a;e.memory=[];this.predict(c)}
  else if(e.step==='predict'){
   const p=D.PERSONAL[e.deck[e.q]],v=e.profiles[e.target]['q'+e.q]
   ids.filter(id=>id!==e.target&&has(id)).forEach(id=>add(id,a[id].guess===v?+a[id].wager:-Math.round(+a[id].wager/2)))
   ;(e.memory??=[]).push({target:e.target,q:e.q,v})
   phase('reveal',name(e.target)+' chose '+p[1][+v],p[0],view('gossip',[card('Confirmed answer',p[1][+v]),card('Correct predictions',ids.filter(id=>id!==e.target&&has(id)&&a[id].guess===v).map(name).join(' · ')||'Nobody')]),{},0)
  }else if(e.step==='reveal'){
   if(++e.turn<ids.length*2)return this.predict(c)
   e.chapter='Memory lane'
   e.test=c.shuffle(e.memory).slice(0,Math.min(5,e.memory.length))
   phase('memory','Who remembers?', 'Recall choices revealed during the friendship test.',view('gossip',[card('Final challenge','Five little details about the people in this room.')]),all(()=>task('Memory lane','Each correct memory earns 150 points.',e.test.map((m,i)=>select('m'+i,name(m.target)+' · '+D.PERSONAL[e.deck[m.q]][0],opts(D.PERSONAL[e.deck[m.q]][1]))))),45)
  }else{
   ids.filter(has).forEach(id=>e.test.forEach((m,i)=>{if(a[id]['m'+i]===m.v)add(id,150)}))
   finish('The friendship report',winners(c)+' know the room best.',view('winner'))
  }
 }
}
// PITCH PLEASE — invention, product parts, presentation, investment and evolving sales.
games.pitch={
 start(c){
  const {e,all,phase}=c;e.chapter='Idea exchange';e.marketDeck=c.shuffle(range(D.MARKETS.length));e.market=0
  phase('ideas','Find the problem','Every invention starts with an inconvenience. Send three problems into the idea exchange.',view('workshop',[card('Problem exchange','Inventors will receive ideas from other players.')]),all(()=>task('Three problems','Think of three silly, solvable problems. Someone else will build the product.',[text('a','Problem one'),text('b','Problem two'),text('c','Problem three')])),55)
 },
 pitch(c){
  const {e,ids,phase,name}=c,id=ids[e.speaker],p=e.companies[id],surprise=D.SURPRISES[e.surprises[e.speaker%D.SURPRISES.length]]
  e.chapter='Live pitch '+(e.speaker+1)+' / '+ids.length;phase('present',p.brand,name(id)+' is in the investor hot seat.',view('prototype',[card('The problem',p.problem),card('The invention',p.slogan),card('Investor question',surprise)],{product:p}),{[id]:task('Present your product','Speak to the room. Use the surprising investor question and defend your pricing.',[text('reply','Answer the investor or leave blank to present aloud',180)])},45)
 },
 invest(c){
  const {e,ids,all,phase,name}=c
  e.chapter='Investment';phase('invest','Funding round','Each investor has 5 investment chips. Put them into competing companies. Unspent chips stay as cash.',view('market',ids.map(id=>{let p=e.companies[id];return card(p.brand,p.slogan,(p.reply?p.reply+' · ':'')+'Price $'+p.price)}),{companies:ids.map(id=>e.companies[id])}),all(id=>task('Invest in rivals','Every chip funds a rival with $100 and earns a share of their gross sales.',[alloc('money','5 investment chips',ids.filter(x=>x!==id).map(x=>opt(x,e.companies[x].brand,'by '+name(x))),5)])),40)
 },
 market(c){
  const {e,all,phase,ids}=c,m=D.MARKETS[e.marketDeck[e.market]]
  e.chapter='Market shock '+(e.market+1)+' / 3'
  phase('adapt',m[0],'Customers are looking for '+m[1]+'. Modify your company before sales are calculated.',view('market',ids.map(id=>{let p=e.companies[id];return card(p.brand,'Cash $'+p.cash+' · '+p.parts.map(k=>D.COMPONENTS[k][2]).join(', '),'Price $'+p.price)}),{companies:ids.map(id=>e.companies[id])}),all(id=>{let p=e.companies[id];return task('Respond to the market','Lower price, raise price, or buy a new feature to match demand.',[select('change','Company decision',[opt('hold','Hold course'),opt('discount','Discount −$20'),opt('raise','Raise price +$20'),opt('upgrade','Upgrade '+m[1]+' · $200',p.cash<200?'Insufficient cash; defaults to hold':'')])],{clues:['Available cash: $'+p.cash,'Price: $'+p.price]})}),35)
 },
 next(c,a){
  const {e,ids,all,phase,add,name,finish,shuffle,has}=c
  if(e.step==='ideas'){
   e.ideas=all((id,i)=>{const other=ids[(i+1)%ids.length],v=a[other];return [v.a||'Shoes that squeak',v.b||'Cold breakfast',v.c||'Waiting in line']})
   e.partOptions=all(()=>shuffle(range(D.COMPONENTS.length)).slice(0,8))
   e.chapter='Prototype lab';phase('build','Prototype lab','Solve a problem from another player and build a prototype from exactly three components.',view('workshop',D.COMPONENTS.slice(0,6).map(x=>card(x[0],'$'+x[1],x[2]))),all(id=>task('Create a product','Choose one problem and three parts. You start with $1,600 for your business.',[select('problem','Problem to solve',opts(e.ideas[id])),multi('parts','Select three parts',e.partOptions[id].map(k=>opt(k,D.COMPONENTS[k][0],'$'+D.COMPONENTS[k][1]+' · '+D.COMPONENTS[k][2])),3,3),text('brand','Product name',32),text('slogan','Slogan',90),number('price','Retail price ($)',40,180,20)])),75)
  }else if(e.step==='build'){
   e.companies=all((id)=>{let v=a[id],parts=v.parts.map(Number),cost=parts.reduce((n,k)=>n+D.COMPONENTS[k][1],0);return {id,owner:name(id),problem:e.ideas[id][+v.problem],brand:v.brand||name(id)+' Industries',slogan:v.slogan||'The future is probably here.',parts,price:v.price,cash:1600-cost,shares:0,revenue:0,upgrade:{}}})
   e.surprises=shuffle(range(D.SURPRISES.length));e.speaker=0;this.pitch(c)
  }else if(e.step==='present'){
   e.companies[ids[e.speaker]].reply=a[ids[e.speaker]]?.reply||''
   if(++e.speaker<ids.length)this.pitch(c);else this.invest(c)
  }else if(e.step==='invest'){
   e.investment=all(id=>a[id]?.money||{});e.returns=all(id=>500-val(e.investment[id]).reduce((x,z)=>x+z*100,0))
   ids.forEach(id=>{let n=ids.reduce((sum,other)=>sum+(e.investment[other]?.[id]||0),0);e.companies[id].cash+=n*100;e.companies[id].shares=n})
   this.market(c)
  }else if(e.step==='adapt'){
   let m=D.MARKETS[e.marketDeck[e.market]],report=[]
   ids.forEach(id=>{let p=e.companies[id],ch=a[id]?.change
    if(ch==='discount')p.price=Math.max(20,p.price-20)
    if(ch==='raise')p.price=Math.min(240,p.price+20)
    if(ch==='upgrade'&&p.cash>=200){p.cash-=200;p.upgrade??={};p.upgrade[m[1]]=(p.upgrade[m[1]]||0)+1}
    let quality=p.parts.filter(k=>D.COMPONENTS[k][2]===m[1]).length+(p.upgrade?.[m[1]]||0)
    let sales=Math.max(1,Math.round(13+quality*7-p.price/13)),gross=sales*p.price,profit=Math.round(gross*.52)
    p.revenue+=gross;p.cash+=profit
    ids.forEach(x=>{let chips=e.investment[x]?.[id]||0;e.returns[x]+=Math.round(chips*gross*.035)})
    report.push(card(p.brand,sales+' units × $'+p.price,'Profit +$'+profit+' · cash $'+p.cash,'good'))
   })
   phase('report','Market report',m[0],view('market',report,{companies:ids.map(id=>e.companies[id])}),{},0)
  }else if(++e.market<3)this.market(c)
  else{
   ids.forEach(id=>add(id,e.companies[id].cash+e.returns[id]))
   finish('The closing bell',winners(c)+' built the most valuable business.',view('market',ids.map(id=>card(e.companies[id].brand,'Company cash $'+e.companies[id].cash,'Investment portfolio $'+e.returns[id])),{companies:ids.map(id=>e.companies[id])}))
  }
 }
}
// THE FINE PRINT — persistent contracts, inspection, sales, interacting payouts, auction.
games.print={
 start(c){const {e,all,ids}=c;e.round=0;e.cash=all(()=>5000);e.tokens=all(()=>2);e.hold=all(()=>[]);e.deck=c.shuffle(range(D.CONTRACTS.length));e.events=c.shuffle(range(D.EVENTS.length));this.market(c)},
 market(c){
  const {e,ids,all,phase}=c;e.round++;e.chapter='Contract cycle '+e.round+' / 4';e.offers=e.deck.slice((e.round-1)*3,e.round*3)
  phase('inspect','The contract exchange','Choose whether to spend an inspection token. The profitable clause is public. The catch is hidden.',view('contracts',e.offers.map(k=>{let x=D.CONTRACTS[k];return card(x[0],x[2],'Acquisition $'+x[1])})),all(id=>task('Inspect before signing','You have '+e.tokens[id]+' inspection tokens and $'+e.cash[id]+'.',[select('inspect','Inspect a hidden clause',[opt('pass','Save token'),...(e.tokens[id]>0?e.offers.map(k=>opt(k,D.CONTRACTS[k][0])):[])])])),30)
 },
 next(c,a){
  const {e,ids,all,phase,has,add,name,finish}=c
  if(e.step==='inspect'){
   const insights=all(id=>{let k=+a[id]?.inspect;if(has(id)&&a[id].inspect!=='pass'&&e.tokens[id]>0&&e.offers.includes(k)){e.tokens[id]--;let x=D.CONTRACTS[k];return x[0]+': '+x[5]+' event costs $'+(-x[6])+'.'}return 'No clause inspected.'})
   phase('buy','Sign or walk away','Buy one contract, sell one you own for half price, or keep your cash.',view('contracts',e.offers.map(k=>card(D.CONTRACTS[k][0],D.CONTRACTS[k][2],'$'+D.CONTRACTS[k][1]))),all(id=>task('Your contract decision','Cash: $'+e.cash[id],[select('deal','Transaction',[opt('pass','Keep cash'),...e.offers.filter(k=>D.CONTRACTS[k][1]<=e.cash[id]&&!((e.hold||{})[id]||[]).includes(k)).map(k=>opt('b'+k,'Buy '+D.CONTRACTS[k][0],'$'+D.CONTRACTS[k][1])),...((e.hold||{})[id]||[]).map(k=>opt('s'+k,'Sell '+D.CONTRACTS[k][0],'+$'+Math.floor(D.CONTRACTS[k][1]/2)))])],{clues:[insights[id]],note:'Owned: '+((e.hold||{})[id]||[]).map(k=>D.CONTRACTS[k][0]).join(', ')})),40)
  }else if(e.step==='buy'){
   ids.filter(has).forEach(id=>{const d=a[id].deal,k=+d.slice(1);e.hold??={};e.hold[id]??=[];if(d[0]==='b'&&e.offers.includes(k)&&!(e.hold||{})[id].includes(k)&&e.cash[id]>=D.CONTRACTS[k][1]){(e.hold||{})[id].push(k);e.cash[id]-=D.CONTRACTS[k][1]}if(d[0]==='s'&&(e.hold||{})[id].includes(k)){e.cash[id]+=Math.floor(D.CONTRACTS[k][1]/2);e.hold[id]=(e.hold||{})[id].filter(x=>x!==k)}})
   const ev=D.EVENTS[e.events[e.round-1]],report=[]
   ids.forEach(id=>{
    let gain=0,details=[]
    for(let k of (e.hold||{})[id]||[]){const x=D.CONTRACTS[k];let n=x[3]===ev[1]?x[4]:x[5]===ev[1]?x[6]:0;gain+=n;if(n)details.push(x[0]+' '+(n>0?'+$':'−$')+Math.abs(n))}
    const good=((e.hold||{})[id]||[]).filter(k=>D.CONTRACTS[k][3]===ev[1]).length
    if(good>1){gain+=good*150;details.push('Portfolio synergy +$'+good*150)}
    e.cash[id]+=gain;e.scores[id]=e.cash[id];report.push(card(name(id),details.join('\n')||'No clauses triggered','Balance $'+e.cash[id],gain<0?'bad':'good'))
   })
   phase('event',ev[0],'All active clauses trigger together. Matching payouts earn a portfolio bonus.',view('contracts',report),{},0)
  }else if(e.step==='event'){
   if(e.round<4)this.market(c)
   else{
    e.mystery=c.pick([-1800,700,1800,3200])
    e.chapter='Closing auction'
    phase('auction','The mystery briefcase','Bid privately. Highest positive bid wins the asset. Its actual value can be negative.',view('auction',[card('Lot 01','Sealed executive briefcase','Estimated value −$1,800 to $3,200')]),all(id=>task('Place a sealed bid','You have $'+e.cash[id]+'. Bid zero to pass.',[number('bid','Bid ($)',0,Math.max(0,Math.min(2500,Math.floor(e.cash[id]/100)*100)),100)])),30)
   }
  }else{
   const max=Math.max(0,...ids.filter(has).map(id=>a[id].bid)),tops=ids.filter(id=>has(id)&&max>0&&a[id].bid===max),winner=tops.length?c.pick(tops):null
   if(winner)e.cash[winner]+=e.mystery-max
   ids.forEach(id=>{e.scores[id]=e.cash[id]+((e.hold||{})[id]||[]).reduce((n,k)=>n+Math.floor(D.CONTRACTS[k][1]/2),0)})
   finish('The books are closed',winner?name(winner)+' purchased the case for $'+max+'. It was worth $'+e.mystery+'. '+winners(c)+' win.':'No winning bid. '+winners(c)+' win.',view('contracts',ids.map(id=>card(name(id),'Cash $'+e.cash[id],'Net worth $'+e.scores[id]))))
  }
 }
}
// THE MISSING SCENE — asymmetric fragments, editor puzzle, live roles and final story playback.
const ROLES=['Writer','Director','Actor','Sound designer','Continuity','Editor','Producer','Script supervisor']
const SFX=['Applause','Gasp','Slide','Stamp','Silence']
games.scene={
 start(c){
  const {e,ids,all,phase,shuffle}=c;e.movie=c.pick(range(D.MOVIES.length));const m=D.MOVIES[e.movie]
  e.chapter='Lost footage';e.roles=all((id,i)=>ROLES[i]);e.fragmentOptions=all((id,i)=>{let k=i%4,item=m.items[k];return {slot:k,options:shuffle([opt('yes',item[1]),opt('no',item[2])]),clue:m.items[(i+1)%4][3]}})
  // Three players still recover all four fragments; the first gets a second slot.
  phase('fragments',m.title,m.premise+' Communication is encouraged. Compare the clues out loud.',view('film',m.items.map(x=>card(x[0],'Footage missing'))),all((id,i)=>{let f=e.fragmentOptions[id];let extra=ids.length===3&&i===0?[select('extra',m.items[3][0],shuffle([opt('yes',m.items[3][1]),opt('no',m.items[3][2])]))]:[];return task(e.roles[id]+' · archive recovery','Your film fragment has one real and one incorrect candidate. Others may know which is which.',[select('fragment',m.items[f.slot][0],f.options),...extra],{clues:[f.clue,...(ids.length===3&&i===0?[m.items[0][3]]:[])]})}),55)
 },
 next(c,a){
  const {e,ids,all,phase,add,name,has,finish,shuffle}=c,m=D.MOVIES[e.movie]
  if(e.step==='fragments'){
   const counts=range(4).map(()=>({yes:0,no:0}))
   ids.forEach((id,i)=>{if(has(id)){const k=e.fragmentOptions[id].slot;counts[k][a[id].fragment]++;if(a[id].fragment==='yes')add(id,180);if(a[id].extra){counts[3][a[id].extra]++;if(a[id].extra==='yes')add(id,180)}}})
   e.official=range(4).map(i=>counts[i].yes>=counts[i].no&&counts[i].yes>0?m.items[i][1]:m.items[i][2])
   e.correct=range(4).filter(i=>e.official[i]===m.items[i][1]).length;e.editor=ids[ids.length-1]
   const options=shuffle(range(4)).map(i=>opt(i,e.official[i]))
   e.chapter='Cutting room';phase('edit','Cutting room','The editor arranges the recovered fragments. Talk through the story with them.',view('film',options.map(x=>card('Recovered footage',x.t))),{[e.editor]:task('Editor’s desk','Reorder the four fragments into a film.',[{id:'order',label:'Film order',kind:'order',options}])},50)
  }else if(e.step==='edit'){
   e.order=(a[e.editor]?.order||range(4)).map(Number);if(has(e.editor))add(e.editor,e.order.filter((x,i)=>x===i).length*90);e.takes=[];e.take=0;this.take(c)
  }else if(e.step==='take'){
   const active=ids[e.take%ids.length],sound=ids[(e.take+1)%ids.length]
   const clip=e.official[e.order[e.take]],line=a[active]?.line||clip,fx=a[sound]?.fx||'Silence'
   ;(e.takes??=[]).push({scene:m.items[e.order[e.take]][0],line,fx,actor:name(active),caption:clip})
   if(has(active))add(active,90);if(has(sound))add(sound,70)
   if(++e.take<4)this.take(c)
   else {e.chapter='Premiere';phase('premiere','World premiere',m.title+' · '+e.correct+' / 4 original fragments recovered.',view('premiere',e.takes.map(x=>card(x.scene,x.line,'Performed by '+x.actor)),{takes:e.takes,movie:m.title}),{},0)}
  }else{
   ids.forEach(id=>add(id,e.correct*100))
   finish('That’s a wrap!',winners(c)+' receive top billing.',view('premiere',e.takes.map(x=>card(x.scene,x.line,x.actor)),{takes:e.takes,movie:m.title}))
  }
 },
 take(c){
  const {e,ids,phase,name}=c,m=D.MOVIES[e.movie],id=ids[e.take%ids.length],sound=ids[(e.take+1)%ids.length],clip=e.official[e.order[e.take]]
  e.chapter='Take '+(e.take+1)+' / 4'
  phase('take',m.title+' — take '+(e.take+1),name(id)+' is performing. '+name(sound)+' is in charge of sound.',view('film',[card('Scene',clip),card('Direction',c.pick(['Play it as a mystery','Deliver it with extreme confidence','Make it sound like a romance','Act as though you forgot something','Whisper dramatically']))],{speaker:name(id)}),{[id]:task('Actor’s cue','Speak aloud with the director’s instruction. You can also write a line for the final storyboard.',[text('line','Line for final film',180)]),[sound]:task('Sound booth','Choose a cue that will play in the final cut.',[select('fx','Sound effect',SFX)])},35)
 }
}
// THE WORST TIMELINE — secret missions and stateful historical interventions.
games.time={
 start(c){
  const {e,all,phase}=c;e.era=0;e.stats=[50,50,50,50];e.energy=all(()=>7);e.history=[];e.missions=all((id,i)=>({index:i%4,high:i<4?true:i%2===0}));e.chapter='Mission briefing'
  phase('brief','The Chronology Institute','Four eras. One shared civilization. Everyone has a different desired future.',view('timeline',[],{stats:e.stats,history:[]}),all(id=>{let m=e.missions[id];return task('Top secret future','Keep this objective private. Each intervention costs energy, and older branches can be restored.',[select('ready','Begin mission',[opt('yes','Ready')])],{clues:[(m.high?'Maximize ':'Minimize ')+D.STAT_NAMES[m.index],'Chronal energy: 7']})}),30)
 },
 era(c){
  const {e,ids,all,phase,shuffle}=c;e.chapter=D.ERAS[e.era]
  e.cards=all(()=>shuffle(range(D.INTERVENTIONS.length)).slice(0,4))
  phase('intervene',D.ERAS[e.era],'Choose an intervention. Every decision changes the same four world statistics.',view('timeline',[],{stats:e.stats,history:e.history}),all(id=>{let m=e.missions[id];return task('Rewrite history','Choose an affordable action, recover energy or restore an earlier branch. Initiative rotates by era.',[select('action','Intervention',[opt('rest','Recharge +2 energy'),...e.cards[id].filter(k=>D.INTERVENTIONS[k][1]<=e.energy[id]).map(k=>{let v=D.INTERVENTIONS[k];return opt('a'+k,v[0],v[1]+' energy · '+v[2].map((x,i)=>D.STAT_NAMES[i]+' '+(x>0?'+':'')+x).join(', '))}),...(e.energy[id]>=3?(e.history||[]).map((h,i)=>opt('b'+i,'Restore '+h.era,'3 energy · blend current timeline with the saved branch')):[])])],{clues:[(m.high?'Maximize ':'Minimize ')+D.STAT_NAMES[m.index],'Energy '+e.energy[id]+' / 9']})}),45)
 },
 next(c,a){
  const {e,ids,phase,has,name,finish}=c
  if(e.step==='brief')return this.era(c)
  if(e.step==='intervene'){
   const old=[...e.stats],log=[],order=ids.slice(e.era%ids.length).concat(ids.slice(0,e.era%ids.length))
   order.forEach(id=>{
    let d=a[id]?.action||'rest',k=+d.slice(1)
    if(!has(id)||d==='rest'){e.energy[id]=Math.min(9,e.energy[id]+2);log.push(card(name(id),'Recharged chronal energy'));return}
    if(d[0]==='a'&&e.cards[id].includes(k)&&e.energy[id]>=D.INTERVENTIONS[k][1]){
     const v=D.INTERVENTIONS[k];e.energy[id]-=v[1];e.stats=e.stats.map((x,i)=>clamp(x+v[2][i],0,100));log.push(card(name(id),v[0],v[2].map((n,i)=>D.STAT_NAMES[i]+' '+(n>0?'+':'')+n).join(' · ')))
    }else if(d[0]==='b'&&(e.history||[])[k]&&e.energy[id]>=3){
     e.energy[id]-=3;e.stats=e.stats.map((x,i)=>Math.round((x+(e.history||[])[k].stats[i])/2));log.push(card(name(id),'Restored '+(e.history||[])[k].era))
    }
   })
   // Decisions have emergent side effects as civilization's indicators diverge.
   if(e.stats[0]>75&&e.stats[1]<45){e.stats[3]=clamp(e.stats[3]-9,0,100);log.push(card('Ripple effect','Pollution from rapid invention reduces happiness.','Happiness −9','bad'))}
   if(e.stats[1]>70&&e.stats[3]>65){e.stats[2]=clamp(e.stats[2]+8,0,100);log.push(card('Ripple effect','Healthy and happy communities prosper.','Prosperity +8','good'))}
   ;(e.history??=[]).push({era:D.ERAS[e.era],stats:old})
   phase('consequences','History has changed',D.ERAS[e.era],view('timeline',log,{stats:e.stats,history:e.history}),{},0)
  }else if(++e.era<4)this.era(c)
  else{
   const goals=ids.map(id=>{let m=e.missions[id],v=e.stats[m.index],points=(m.high?v:100-v)*10+e.energy[id]*10;e.scores[id]=points;return card(name(id),(m.high?'Maximize ':'Minimize ')+D.STAT_NAMES[m.index],points+' chronal points')})
   finish('Timeline permanently locked',winners(c)+' achieved their secret future.',view('timeline',goals,{stats:e.stats,history:e.history}))
  }
 }
}
const API={start,next,ready,normalize,simulate,parseAction,games,copy,rand,keys}
if(typeof module!=='undefined')module.exports=API
else root.BJEngine=API
})(typeof window==='undefined'?globalThis:window)
