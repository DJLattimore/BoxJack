/* Original tutorial diagrams. They demonstrate the actual phases of each game. */
const Tutorial=(()=>{
 const SPEECH={"alibi":["Two players are suspects. Investigators choose a lead to uncover evidence.","Suspects receive different pieces of the same case. Privately reconstruct your timeline.","Compare statements to the evidence. Cite a contradiction. Correct deductions and convincing alibis score."],"defend":["The court assigns you a side. Create an exhibit and choose your argument tactic.","Present your case aloud, or use your written brief. Listen to the other side.","Choose a counter tactic. Win your objection, and then the ruling, for points."],"sponsor":["Read your private sponsorship objectives. Only you know what you want the group to choose.","Discuss the topic. Steer the group toward your sponsors' options without giving yourself away.","Accuse a rival of taking a specific sponsorship. Successful deals and correct guesses pay; wrong accusations cost you."],"expert":["Choose your specialty. Correct answers in your subject earn bonus points.","Answer real trivia, wager confidence, and use research credits to eliminate wrong options.","Practical exams test what you've learned. Correct answers and careful wagers earn points."],"draw":["Everyone gets a secret object to add to the same picture.","Take turns drawing on one shared canvas. Your strokes are limited, and each earlier artist's marks stay.","Guess the other artists' secret objects. Recognizable contributions score for both artist and guesser."],"who":["Privately answer four questions about yourself. Be honest, or your friends won't stand a chance.","Predict a friend's actual choice. Wager confidence for a bigger reward if you're right.","Remember the answers revealed in the game. Recall them during the final lightning round."],"pitch":["Write three problems. Your problems go to another inventor, and you receive someone else's.","Pick a problem, assemble components, name your product, set a price, and pitch it to the room.","Invest chips in rival companies and react to market events. Profit and investment returns decide the winner."],"print":["Start with five thousand dollars and two inspection tokens. Reveal hidden clauses before signing.","Buy, sell, or hold contracts. Events change payouts, so keep an eye on your portfolio.","Bid for a mystery asset in the final auction. Finish with the most money to win."],"scene":["Everyone receives different pieces of a movie, mixed with decoys. Discuss which fragments belong.","The editor arranges the scenes. Perform your assigned role, and choose sound cues.","Watch your reconstructed film. Correct fragments, good order, and completed roles earn points."],"time":["Each traveler receives a private goal for the same civilization. Keep your goal secret.","Spend chronal energy to intervene or rest. Every era changes the world for everyone.","Revisit earlier branches or repair the civilization. Your secret goal determines your score when history locks."]};
 const paper=(heading,body,kind='')=>`<div class="lessonPaper ${kind}"><small>${heading}</small>${body}</div>`;
 const tag=(s,kind='')=>`<span class="lessonStamp ${kind}">${s}</span>`;
 const arrow='<span class="lessonArrow" aria-hidden="true">➜</span>';
 const split=(...parts)=>'<div class="lessonSplit">'+parts.join('')+'</div>';
 const options=(rows)=>'<div class="lessonOptions">'+rows.map(([s,k])=>'<div class="'+(k||'')+'">'+s+'</div>').join('')+'</div>';
 const token=(letter,label,color)=>`<div class="lessonPerson"><span style="--token:${color}">${letter}</span><b>${label}</b></div>`;
 const chips=(...str)=>'<div class="lessonChips">'+str.map(s=>'<span>'+s+'</span>').join('')+'</div>';
 const bars=(values)=>'<div class="lessonBars">'+values.map(([name,value,col])=>`<div><span>${name}</span><i><b style="--bar:${value}%;--bar-color:${col}"></b></i><strong>${value}</strong></div>`).join('')+'</div>';
 const drawing=(stage)=>`<div class="lessonSketch"><div class="lessonSketchTitle">SHARED CANVAS</div><div class="doodleScene"><div class="doodleSun"></div><div class="doodleMountain"></div><div class="doodleHill"></div>${stage>0?'<div class="doodleBoat"><div></div></div>':''}${stage>1?'<span class="doodleCheck">✓</span>':''}</div><div class="lessonSketchFoot">${stage===0?'First artist':stage===1?'Next artist adds a boat':'The hidden boat is found!'}</div></div>`;
 const scenes=(arr)=>'<div class="lessonFilm">'+arr.map(([n,icon,name])=>`<div><small>SHOT ${n}</small><strong>${icon}</strong><span>${name}</span></div>`).join('')+'</div>';
 const data={
 alibi:[
 ['Search for clues',split(paper('PRIVATE ROLE',token('A','Suspect A','#dfac76')+token('B','Suspect B','#be7359')),arrow,paper('INVESTIGATORS',options([['Search the library','selected'],['Check the station',''],['Question a witness','']]),'evidence'))],
 ['Rebuild your story',split(paper('SUSPECT A',chips('8:10','Library')+tag('PRIVATE')),paper('SUSPECT B',chips('8:40','Station')+tag('PRIVATE')),arrow,paper('TIMELINE',options([['Where were you?',''],['When did you leave?','selected']]),'evidence'))],
 ['Catch a contradiction',split(paper('STATEMENT', '<b class="lessonBig">8:40</b><p>I was at the station.</p>'),arrow,paper('EVIDENCE','<b class="lessonBig">8:40</b><p>Library door log</p>'+tag('CONTRADICTION','correct'),'evidence'))]],
 defend:[
 ['Prepare your case',split(paper('THE CHARGE','<b class="lessonBig">Stealing the last cookie.</b>'+tag('DEFENSE')),arrow,paper('YOUR EXHIBIT','<b>Cookie receipt</b>'+options([['Logic','selected'],['Emotion',''],['Absurdity','']]),'legal'))],
 ['Present your arguments',split(paper('PROSECUTION',token('P','Present aloud','#e3ae60')+'<p>“The cookie was missing!”</p>'),paper('DEFENSE',token('D','Written or live','#75afc1')+'<p>“The receipt proves it was mine.”</p>','legal'))],
 ['Challenge & win',split(paper('OPPONENT','<b class="lessonBig">Emotion</b>'),arrow,paper('YOUR COUNTER','<b class="lessonBig">Logic</b>'+tag('OBJECTION!','correct'),'legal'),arrow,paper('VERDICT',tag('POINTS AWARDED','correct')))]],
 sponsor:[
 ['Keep your deal secret',split(paper('PRIVATE CONTRACT','<b class="lessonBig">Promote popcorn</b><p>Your sponsor pays if the group chooses it.</p>'+tag('ONLY YOU CAN SEE THIS'),'secret'),arrow,paper('PUBLIC TOPIC','<b class="lessonBig">Movie night snack?</b>'+options([['Popcorn',''],['Candy',''],['Chips','']]),'broadcast'))],
 ['Influence the group',split(paper('DISCUSSION','<b>“Popcorn is a classic!”</b>'+token('M','You','#e55383')),arrow,paper('GROUP DECISION',options([['Popcorn ✓','correct'],['Candy',''],['Chips','']])+tag('DEAL COMPLETE','correct'),'broadcast'))],
 ['Expose a rival',split(paper('YOUR ACCUSATION',token('J','Jordan','#74bdc8')+'<b>Sponsored candy?</b>'),arrow,paper('SPONSOR REVEAL','<b class="lessonBig">Candy</b>'+tag('CORRECT GUESS','correct'),'secret'),paper('BE CAREFUL','<b>Wrong accusation</b>'+tag('LOSE POINTS','wrong')))]],
 expert:[
 ['Choose a specialty',split(paper('ENROLLMENT',options([['Science','selected'],['History',''],['Culture','']]),'chalk'),arrow,paper('BONUS','<span class="lessonHuge">★</span><b>Correct in your field = extra credit</b>','chalk'))],
 ['Answer & wager',split(paper('QUIZ','<b>Which planet has rings?</b>'+options([['Earth','removed'],['Saturn','correct'],['Mercury','removed'],['Mars','']]),'chalk'),paper('CONFIDENCE',chips('Low','High')+tag('RESEARCH: 2 ANSWERS REMOVED'),'chalk'))],
 ['Practical exams',split(paper('OBSERVE',chips('Red','Blue','Green')+'<p>Remember the pattern.</p>','chalk'),arrow,paper('RECALL',options([['Red • Blue • Green ✓','correct'],['Blue • Green • Red','']])+tag('EXTRA CREDIT','correct'),'chalk'))]],
 draw:[
 ['Get your secret object',split(paper('PRIVATE OBJECT','<span class="lessonHuge">⛵</span><b>Draw a boat</b>'+tag('KEEP IT SECRET')),arrow,drawing(0))],
 ['Add to the shared canvas',split(drawing(0),arrow,drawing(1))],
 ['Find hidden drawings',split(drawing(2),arrow,paper('YOUR GUESS',options([['Boat ✓','correct'],['Rocket',''],['Chair','']])+tag('ARTIST + GUESSER SCORE','correct')))]],
 who:[
 ['Answer in private',split(paper('YOUR PROFILE','<b>Ideal weekend?</b>'+options([['Movie night','selected'],['Road trip',''],['Sleeping in','']]),'radio'),arrow,paper('SECRET',token('S','Sam','#b88ed8')+tag('SAVED TO PROFILE')))],
 ['Predict your friend',split(paper('WHAT WOULD SAM PICK?',options([['Movie night','selected'],['Road trip',''],['Sleeping in','']]),'radio'),arrow,paper('WAGER',chips('Low','High')+tag('LOCKED IN'),'radio'))],
 ['Reveal & remember',split(paper('REVEAL',token('S','Sam','#b88ed8')+tag('MOVIE NIGHT','correct')),arrow,paper('MEMORY ROUND','<b>Who chose movie night?</b>'+options([['Sam ✓','correct'],['Alex',''],['Jo','']]),'radio'))]],
 pitch:[
 ['Trade ideas',split(paper('YOUR 3 PROBLEMS',options([['Cold pizza',''],['Lost keys',''],['Wet socks','']]),'blueprintPaper'),arrow,paper('ANOTHER INVENTOR',token('B','Inventor B','#79bdb8')+'<p>Receives your ideas</p>'))],
 ['Build & pitch',split(paper('PROBLEM','<b>Cold pizza</b>'+chips('Heater','Timer','Wheels'),'blueprintPaper'),arrow,paper('THE PRODUCT','<span class="lessonHuge">♨</span><b>Pizza Rover</b><p>Price: $120</p>'+tag('PITCH LIVE'),'blueprintPaper'))],
 ['Invest & adapt',split(paper('INVESTORS',chips('$100','$100','$100')+'<p>Fund rival inventions.</p>'),arrow,paper('MARKET SHOCK','<b class="lessonBig">Heat wave!</b>'+tag('CHANGE STRATEGY','wrong')),arrow,paper('RESULT','<b class="lessonBig">$</b>'+tag('PROFIT + RETURNS','correct')))]],
 print:[
 ['Inspect the deal',split(paper('YOUR WALLET','<b class="lessonBig">$5,000</b>'+chips('Inspect','Inspect'),'legal'),arrow,paper('CONTRACT','<b>Delivery agreement</b><p>Hidden clause: payout doubles on rain.</p>'+tag('INSPECT FIRST'),'legal'))],
 ['Manage your portfolio',split(paper('CONTRACTS',options([['Delivery','selected'],['Insurance',''],['Licensing','']]),'legal'),paper('YOUR DECISION',chips('Buy','Sell','Hold')+tag('MARKET EVENT: RAIN'),'legal'))],
 ['Bid in the auction',split(paper('MYSTERY ASSET','<span class="lessonHuge">?</span><p>Submit a sealed bid.</p>','legal'),arrow,paper('FINAL VALUE','<b class="lessonBig">$8,200</b>'+tag('MOST MONEY WINS','correct')))]],
 scene:[
 ['Find the missing footage',split(paper('PRIVATE CLUE','<b>“The hero leaves the station before sunset.”</b>'),arrow,scenes([['?','▣','Station'],['?','☀','Sunset'],['?','✦','Decoy']]))],
 ['Direct the scene',split(paper('EDITOR',scenes([['1','▣','Station'],['2','☀','Sunset']])),paper('CAST & CREW',options([['Actor · Say your line','selected'],['Sound · Door slam','']])) )],
 ['Watch the final cut',split(scenes([['1','▣','Station'],['2','☀','Sunset'],['3','★','Finale']]),arrow,paper('PREMIERE',tag('CORRECT ORDER','correct')+tag('ROLES COMPLETED','correct')))]],
 time:[
 ['Read your secret goal',split(paper('PRIVATE MISSION','<b>Keep happiness high.</b>'+tag('SECRET TARGET'),'chrono'),paper('WORLD NOW',bars([['Happiness',45,'#7bb9ad'],['Prosperity',55,'#e4ad5f'],['Technology',40,'#9e8ae6'],['Environment',70,'#89bb88']]),'chrono'))],
 ['Change history',split(paper('INTERVENTION',options([['Fund research','selected'],['Rest','']])+chips('Energy × 2'),'chrono'),arrow,paper('NEW ERA',bars([['Happiness',49,'#7bb9ad'],['Prosperity',55,'#e4ad5f'],['Technology',75,'#9e8ae6'],['Environment',60,'#89bb88']]),'chrono'))],
 ['Repair or restore',split(paper('PAST BRANCH','<b class="lessonBig">ERA 2</b>'+tag('RESTORE BRANCH'),'chrono'),arrow,paper('FUTURE LOCK',bars([['Happiness',82,'#7bb9ad'],['Technology',71,'#9e8ae6']])+tag('SECRET TARGET REACHED','correct'),'chrono'))]]
 };
 let current=null;
 function open(gid,done){
  if(current)return;const game=byId[gid],steps=data[gid]; if(!game||!steps)return;
  let index=0,a=null,closed=false;
  const d=dialog('', 'tutorialDialog '+gid);current=d;
  d.style.setProperty('--lesson-accent',game.color);
  function stop(){if(a){a.pause();a.onended=null;a.onerror=null;a=null}ducked=false;if(music)music.volume=audioVol.music}
  function speak(){stop();if(!audioVol.voice)return;clearTimeout(voiceTimer);voice?.pause();const key='tutorial-'+gid+'-'+index;const src=typeof PREVIEW_AUDIO!=='undefined'?PREVIEW_AUDIO[key]:'audio/'+key+'.mp3';if(!src)return;const clip=a=new Audio(src);clip.volume=audioVol.voice;ducked=true;if(music)music.volume=audioVol.music*.2;clip.onended=()=>{if(a===clip)stop()};clip.onerror=()=>{if(a===clip)stop()};clip.play().catch(()=>{if(a===clip)stop()})}
  function finish(start){if(closed)return;closed=true;stop();d.close();d.remove();current=null;if(start&&done)done()}
  function render(play=true){
   const [title,visual]=steps[index];d.innerHTML=`<button class="close" data-tutorial-close aria-label="Close tutorial">×</button><div class="lessonHeader"><div><span>HOW TO PLAY</span><h2>${esc(game.name)}</h2></div><div class="lessonSteps" aria-label="Tutorial step ${index+1} of 3">${steps.map((_,i)=>`<button data-lesson-step="${i}" class="${i===index?'active':i<index?'complete':''}" aria-label="Step ${i+1}" aria-current="${i===index?'step':'false'}">${i+1}</button>`).join('')}</div></div><div class="lessonBody"><aside class="lessonHost"><canvas width="420" height="460" id="lessonCast"></canvas><b>${esc(game.host)}</b><small>EXAMPLE PLAY</small></aside><div class="lessonContent"><h3>${esc(title)}</h3><div class="lessonVisual">${visual}</div><p class="lessonCaption">${esc(SPEECH[gid][index])}</p></div></div><div class="lessonFooter"><button class="secondary" data-lesson="replay" aria-label="Replay voice narration">↻ Replay voice</button><button class="quiet lessonSkip" data-lesson="skip">${done?'Skip tutorial':'Close guide'}</button><button class="secondary" data-lesson="back" ${index===0?'disabled':''}>← Back</button><button class="primary" data-lesson="next">${index===2?(done?'Start game →':'Done'):'Next →'}</button></div>`;
   CastArt.paint(d.querySelector('#lessonCast'),gid,index===2?'celebrate':'idle');
   d.querySelector('[data-tutorial-close]').onclick=()=>finish(false);
   d.querySelectorAll('[data-lesson-step]').forEach(b=>b.onclick=()=>{index=Number(b.dataset.lessonStep);render()});
   d.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>{switch(b.dataset.lesson){case 'replay':speak();break;case 'skip':finish(!!done);break;case 'back':index=Math.max(0,index-1);render();break;case 'next':if(index===2)finish(!!done);else{index++;render()}break}});
   if(play)speak()
  }
  d.oncancel=e=>{e.preventDefault();finish(false)};
  d.onclose=()=>{if(!closed){stop();if(current===d)current=null;d.remove()}};
  render()
 }
 return {open}
})()
