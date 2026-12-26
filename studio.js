// Original vector cast, shared by the game shelf, rules and host stage.
const cast={
who:`<path fill="#ff7299" d="M209 48q-12-28 13-34h43q31 1 23 35-3 16-22 15l-2 17-20-16q-24 4-35-17Z"/><path d="M240 35q0-16 14-10t-3 17m-1 11v.1" stroke-width="8"/>
<path fill="#ffcf44" d="M75 92Q45 72 42 95t32 24M219 90q33-33 39-6t-31 31"/>
<path fill="#fff8ea" d="M59 152Q75 121 70 89C62-9 225-24 224 89q0 36 23 55-11 24-47 8-26 38-54 5-29 26-47-2-27 18-40-3Z"/>
<path fill="#cdc5ff" stroke="none" d="M210 58q-2 97-126 90l19-3q13 28 43 4 30 32 53-6l34 3q-15-13-17-58Z"/>
<g transform="rotate(-10 140 80)"><ellipse fill="#1b1530" cx="117" cy="69" rx="7" ry="16"/><ellipse fill="#1b1530" cx="178" cy="69" rx="7" ry="16"/><path fill="#251833" d="M124 94q20 8 47-1-19 48-47 1Z"/><path stroke="#ff789a" d="M141 106h13M96 89l10 2m82 0 10-3"/></g>
<path stroke="#fff" d="M50 52 31 42m19 27-27-2M69 37 59 19"/> `,
alibi:`<path fill="#e49a4d" d="M69 165q11-44 63-48 71-6 88 48Z"/><path fill="#fdf7df" d="m120 128 26 35 33-36"/>
<path fill="#71698b" d="M73 81Q26 6 100 42q44-25 94-4 74-39 29 45l15 24-21 1 9 11-29 4q-49 46-94 1l-34-4 9-12-21-4Z"/>
<path fill="#29233e" d="M87 78q28-19 57 4l13 3q53-29 62 7-23 39-63 11-53 27-69-25Z"/>
<path stroke="#fff" stroke-width="10" d="m112 89 12 2m51-1 12-2"/>
<ellipse fill="#fff2cc" cx="147" cy="113" rx="33" ry="18"/><path fill="#201931" d="M135 105h23q-10 17-23 0Z"/>
<path fill="#ffcb59" d="M78 56 99 9l47 6 48-9 21 55Z"/><path stroke-width="13" d="M88 44h118"/><ellipse cx="145" cy="63" rx="114" ry="13" fill="#ffc356"/>
<path d="m218 120 36 41" stroke-width="20"/><path stroke="#fd8a67" d="m230 132 23 27" stroke-width="8"/><circle cx="199" cy="98" r="38" fill="#b5faff" fill-opacity=".56"/><path stroke="white" d="M175 94q1-14 16-18"/>
<path stroke="#fff" d="M253 86l21-9m-21 26 22 6M42 93 21 86"/> `,
pitch:`<path fill="#ffdc42" d="M46 166q-3-27 33-48Q27 56 85 38L70 15q17-6 35 12L109 7q15 1 18 22 57-6 57 57l-35 50 18 32Z"/>
<path fill="#ff8245" d="M153 78q41-15 50 13l-16 30q-46 11-50-24Z"/>
<path fill="#222039" d="M58 59h112l-8 32q-32 16-41-15-22 36-51 11Z"/><path stroke="white" d="m82 77 9-10m48 10 7-10"/>
<g transform="rotate(-16 184 100)">
<path fill="#eee2fc" d="m165 102 16 59h22l-11-59Z"/><rect x="129" y="79" width="58" height="43" rx="15" fill="#82deed"/><path fill="#fffbe9" d="m182 79 66-37v115l-66-35Z"/><ellipse fill="#f76794" cx="247" cy="99" rx="18" ry="57"/><ellipse fill="#44244e" cx="249" cy="100" rx="6" ry="24"/></g>
<path fill="#ffde44" d="M91 122q35 29 51-5 29 30-19 46"/><path stroke="#fff" d="m270 41 18-14m-11 33 19-3m-21 23 19 7M32 105l-17 8"/> `
}
function art(g){
 return `<svg class="cast" aria-hidden="true" viewBox="0 -2 305 184" stroke="#1b1431" stroke-linecap="round" stroke-linejoin="round" stroke-width="6" fill="none"><g>${cast[g]}</g></svg>`
}
function mascot(i){
 if(liveGames.includes(document.body.dataset.game))return crew(i,document.body.dataset.game)
 let mouths=['M20 34q8 10 16 0','M19 34h18q-8 14-18 0Z','M24 36h9','M22 36q6-6 12 0']
 let tops=['M11 17 9 4 22 13M34 13 47 4 45 17','M27 16V4m-3 1h6','M19 14 15 6l12 4 8-7 1 12','M8 24Q-2 10 16 15m25 0q17-5 7 10']
 return `<svg class="buddy" viewBox="0 0 56 56" stroke="#19142e" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="${colors[i]}"><path d="M6 34Q5 11 28 11t22 23q0 16-22 16T6 34Z"/><path d="${tops[i%4]}"/><path stroke-width="5" d="${i%3===1?'m16 26 6 1m11 0 6-1':'M19 24v4m18-4v4'}"/><path d="${mouths[(i+Math.floor(i/4))%4]}" fill="#19142e"/><path stroke="white" d="m12 33 3 1m26 0 3-1"/>${costumes[document.body.dataset.game]||""}</svg>`
}
const liveGames=keys(games)
function roundText(s){
 const o=options(s)
 return (finale(s)?'Final round':'Round '+s.round+(o.rounds?' / '+o.rounds:''))+(multiplier(s)===2?' · 2× points':'')
}
function timerView(s){
 const length=s.phase==='answer'?pace[options(s).pace][0]:s.phase==='vote'?pace[options(s).pace][1]:s.phase==='results'?10:3
 return s.end?`<div id="time" data-duration="${length}"></div>`:''
}
function choices(s){
 if(couch){const o=options(s);return '<div class="settings localOpt">'+btn('set-rounds','<small>Rounds</small>'+(o.rounds||'Endless'))+btn('set-double','<small>2× finale</small>'+(o.double?'On':'Off'),!o.rounds)+'</div>'}
 const o=options(s)
 return `<div class="settings">${Object.entries({rounds:['Rounds',o.rounds||'Endless'],pace:['Timer',o.pace],double:['2× finale',o.rounds?(o.double?'On':'Off'):'—'],auto:['Auto reveal',o.auto?'On':'Off']}).map(([k,[label,value]])=>btn('set-'+k,'<small>'+label+'</small>'+value,k==='double'&&!o.rounds)).join('')}</div><p class="hint">${pace[o.pace][0]}s to write · ${pace[o.pace][1]}s per vote</p>`
}
function podium(r){
 let s=r.state,all=ranking(r),value=id=>s.scores?.[id]||0
 return '<div class="ranks">'+all.map((id,i)=>{
  let rank=all.findIndex(k=>value(k)===value(id))+1
  return `<div class="rank ${rank===1?'jointFirst':''}" style="--delay:${i*.065}s;--shade:${colors[r.players[id].color]}"><b>#${rank}</b>${person(r.players[id])}<div class="gain">${s.bonus?.[id]?'<mark>+'+s.bonus[id]+'</mark>':''}</div><strong>${value(id)}</strong><div class="track" style="width:${100*value(id)/Math.max(1,value(all[0]))}%"></div></div>`
 }).join('')+'</div>'
}
function spotlight(g){
 const dialog=document.createElement('dialog')
 dialog.style.setProperty('--accent',games[g][2])
 dialog.innerHTML=`<button class="dismiss" aria-label="Close">×</button>${art(g)}<h2>${games[g][0]}</h2><p>${games[g][3].replace(' on your phone','')}</p><section><small>Sample prompt</small><p id="sample"></p></section><button id="reroll">Shuffle prompt ↻</button>`
 document.body.append(dialog)
 function roll(){let a=shuffle(bank[g]);$('#sample').textContent=g==='pitch'?a.slice(0,3).join(' • '):a[0]}
 roll();$('#reroll').onclick=roll;dialog.querySelector('.dismiss').onclick=()=>dialog.close()
 dialog.onclose=()=>dialog.remove();dialog.showModal()
}
