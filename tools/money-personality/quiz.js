import {behaviors} from './behaviors.js';
import {guideMarkup,bindGuide} from './guide.js';
import {souvenir,powers} from './souvenirs.js';
import {scenes} from './story.js';
import {profiles,styles,combinations} from './profiles.js';
import {reflections} from './reflection.js';
import {habits,habitKeys,frequency} from './habits.js';
import {count,firstHabit,questionAt,readout,affected} from './model.js';

const root=document.querySelector('#main'), byId=id=>document.getElementById(id);
const answers=[];
let editing=false,original=null;
const n=i=>String(i).padStart(2,'0');
const names=(keys,labels)=>new Intl.ListFormat('en',{type:'conjunction'}).format(keys.map(k=>labels[k].name));
const icon=(path,w=24,h=24)=>'<svg width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>';
const arr=icon('M3 12h17m-6-6 6 6-6 6'),back=icon('M21 12H4m6 6-6-6 6-6'),down=icon('M12 3v12m-5-5 5 5 5-5 M4 17v4h16v-4');
const lock=icon('M4 10h16v11H4zM7 10V7a5 5 0 0 1 10 0v3M12 14v3');
const sun=icon('M1 22 Q8 19 15 22 T29 22 T43 22 M6 26 Q12 24 17 26 T30 26 M13 19 A9 9 0 0 1 31 19 M22 2 V6 M9 7 L12 10 M35 7 L32 10 M3 15 L7 16 M41 15 L37 16',44,30);
const tag=(label)=>'<div class="q-tag">'+label+'</div>';
const button=(id,label,cls='')=>'<button id="'+id+'" type="button" class="'+cls+'">'+label+'</button>';
const art=(key,extra='')=>'<div class="portrait '+key+'" aria-hidden="true"><img id="scene" src="'+scenes[key]+'" alt="">'+extra+'</div>';
const currentLabel=(i,values=answers)=>questionAt(i,values).options.find(([id])=>id===values[i])[1];
function show(mode,html,focus=true){
 root.className=mode;
 root.innerHTML=html;
 if(!focus)return;
 root.querySelector('h1').focus({preventScroll:true});
 // Keep the question at a predictable reading position, even on small phones.
 const first=root.querySelector('.quiz')||root;
 const y=first.getBoundingClientRect().top+window.scrollY;
 window.scrollTo({top:mode==='asking'&&innerWidth<780?y:0,behavior:'instant'});
}
function start(focus=true){
 answers.length=0;checks.clear();editing=false;original=null;
 show('welcome','<div class="quiz">'+art('light')+'<section class="copy">'+
   tag(count+' questions &nbsp; / &nbsp; About 4 min')+
   '<h1 tabindex="-1">What’s your <em>money personality?</em></h1>'+
   '<p class="intro">Two people can save the same $300 for very different reasons. What’s yours?</p>'+
   '<p>Play through one weekend, then look back at your last 90 days. Discover what drives you, how you decide and which habits might be getting in the way.</p>'+
   '<div class="start-links">'+button('go','Start the weekend '+arr,'primary')+
   '<a class="compare-link" href="#types">Explore the four types</a></div>'+
   '<p class="privacy">'+lock+'<span>No signup or account details. Your answers stay in this tab.</span></p></section></div>',focus);
 byId('go').onclick=()=>ask(0);
}
function option([id,label,,symbol],j,selected,format){
 const letter='<span aria-hidden="true">'+String.fromCharCode(65+j)+'</span>';
 const send=icon('M3 3l18 9-18 9 3-9ZM6 12h15');
 const inside=format==='frequency'?label:format==='text'?label+send:format==='cards'?icon(powers[symbol])+label:letter+label;
 return '<button type="button" data-id="'+id+'" aria-pressed="'+(id===selected)+'">'+inside+'</button>';
}
function ask(i){
 const q=questionAt(i,answers);
 const selected=answers[i];
 show('asking','<div class="quiz">'+art(q.art,souvenir(i,q))+'<section class="copy"><div class="q-head">'+tag(q.time)+'<span class="position">'+(editing?'Review · ':'')+n(i+1)+' / '+count+'</span></div>'+
   '<div class="track" aria-hidden="true">'+Array.from({length:count},(_,j)=>'<i class="'+(j<i?'past':j===i?'now':'')+'"></i>').join('')+'</div>'+
   '<h1 tabindex="-1"><span class="sr-only">Question '+(i+1)+' of '+count+'. </span>'+q.title+'</h1>'+
   '<p class="setup" id="setup">'+(q.reply?'<span class="sr-only">Sam replied '+q.reply+' </span>':'')+q.setup+'</p>'+
   '<fieldset aria-describedby="setup"><legend class="'+(q.prompt?'':'sr-only')+'">'+(q.prompt||'Choose the closest response.')+'</legend>'+
   '<div class="choices '+(q.format||'list')+(q.options.length>5?' many':'')+'">'+q.options.map((item,j)=>option(item,j,selected,q.format)).join('')+'</div></fieldset>'+
   button('back',back+(editing?'Cancel edit':'Back'),'plain')+'</section></div>');
 for(const el of root.querySelectorAll('[data-id]'))el.onclick=()=>choose(i,el.dataset.id);
 byId('back').onclick=()=>{
   if(editing){answers.splice(0,answers.length,...original);result();return}
   if(i===0)start();else ask(i-1);
 };
}
function choose(i,value){
 const previous=answers.slice();
 answers[i]=value;
 if(i===0&&previous[0]!==value)answers[1]=undefined;
 if(!editing){
   if(previous[i]!==undefined&&previous[i]!==value){
     // Going back can change later options. Don't highlight stale selections.
     if([0,1,2,4,6].includes(i))answers[8]=undefined;
     if([3,5,7].includes(i))answers[9]=undefined;
     if(i>=10&&i<count-1)answers[count-1]=undefined;
   }
   if(i===count-1){result();return}
   ask(i+1);return;
 }
 // Restore the whole previous result on cancel, including dependent answers.
 if(i===0&&answers[1]===undefined){ask(1);return}
 const next=affected(answers,original).find(index=>index>i);
 if(next!==undefined){answers[next]=undefined;ask(next);return}
 result();
}
function revisit(i){
 original=answers.slice();editing=true;ask(i);
}
function compareKey(r){
 return r.motivation.split.find(k=>k!==r.key)||behaviors[r.key].peer;
}
function typeGuide(){
 // The guide never changes answers. Only a completed quiz supplies a match.
 const complete=root.classList.contains('finished');
 const r=complete?readout(answers):null;
 const key=complete?r.key:'A';
 show('type-guide',guideMarkup(complete,art('lake')));
 if(complete)byId('leave-guide').dataset.restore='true';
 bindGuide(root,key,complete?compareKey(r):behaviors[key].peer,()=>{
   history.replaceState(history.state,'',location.href.split('#')[0]);
   if(complete)result();
   else {start(false);ask(0)}
 });
 if(complete){
   const comparison=byId('comparison');
   comparison.querySelector('h2').focus({preventScroll:true});
   comparison.scrollIntoView({block:'start',behavior:'instant'});
 }
}
window.addEventListener('hashchange',()=>{
 if(location.hash==='#types'&&!root.classList.contains('type-guide'))typeGuide();
 else if(location.hash!=='#types'&&root.classList.contains('type-guide')){
   if(root.querySelector('#leave-guide[data-restore]'))result();
   else start();
 }
});
const botanical=icon('M5 28Q9 14 27 4 M11 18Q3 5 30 2Q30 27 11 21 M16 14l1-5M16 14l7-1',33,31);
const moonrise=icon('M4 24h26M8 28h15M6 20a11 11 0 0 1 14-14 9 9 0 0 0 7 14zm19-17v8m-4-4h8',34,32);
function examples(r){
 const s=styles[r.style.key];
 const clue=group=>group.signals.find(v=>v.key===group.key).reason;
 return '<section class="instinct" aria-label="Two clues from your answers">'+
   '<div>'+tag(profiles[r.key].value+' · Your motivation')+'<p>'+clue(r.motivation)+'</p></div>'+
   '<div>'+tag(s.value+' · How you decide')+'<p>'+clue(r.style)+'</p></div>'+
   '<a class="compare-link" href="#types">Compare types '+arr+'</a></section>';
}
function profileReading(r){
 const a=reflections[r.key],b=reflections[r.style.key];
 const column=(kind,heading,mark,entries)=>'<div class="trait '+kind+'"><h2>'+mark+heading+'</h2>'+
   entries.map(([title,text])=>'<div><h3>'+title+'</h3><p>'+text+'</p></div>').join('')+'</div>';
 return '<section class="character" aria-label="Understanding your money personality">'+
   column('strengths','Your strengths',botanical,[a.strengths[0],b.strengths[0]])+
   column('blind','Possible blind spots',moonrise,[a.blind[0],b.blind[0]])+'</section>';
}
function habitReading(r){
 const {focus,pattern,repeated,contextKey,answered}=r;
 const amount=k=>frequency[answers[habitKeys.indexOf(k)+firstHabit]];
 const bits=[];
 let title,note,label='Your last 90 days';
 if(pattern){
   label='Your last 90 days';
   title=pattern.name;
   note=pattern.tension[r.key];
   const description=amount(focus)==='Often'?'You said '+pattern.reason.replace(/^you /,'you often '):'A few times in the last 90 days, '+pattern.reason;
   bits.push(description+'. You chose this as the habit that got in your way most.');
 }else if(focus==='basics'){
   title='When there’s little room to choose';
   note='You chose covering the basics as the biggest challenge. What would make the next seven days feel a little more manageable?';
   bits.push('Essential costs can crowd out even a carefully made plan. This week starts with one expense and one question.');
 }else if(repeated.length){
   title=focus==='none'?'You didn’t feel held back':'A question to keep open';
   note=focus==='none'?'You noticed some things more than once and said they didn’t get in the way. What helped you keep your priorities in view?':'You left the impact question open. Only you can say whether these moments changed what you could do next.';
   bits.push('Your answers describe how often something happened. We’ve left the consequences for you to judge.');
 }else if(!answered.length){
   title='Your habits are yours to name';
   note='You left the six habit questions open. Your type and decision style alone can’t tell us which habits you have.';
   bits.push('This week’s exercise uses your weekend choices. You can revisit the questions at any time below.');
 }else{
   title='No recurring pattern stood out';
   note='You didn’t report a recurring habit in the questions you answered. Which choice from the last three months would you happily make again?';
   bits.push('One occasion doesn’t establish a habit. We used your motivation and decision style to shape this week’s experiment.');
 }
 if(contextKey==='tight'&&focus!=='basics')bits.push('You said there was little room after essentials. A tight budget itself doesn’t tell us anything about your habits.');
 if(contextKey==='varies'&&focus!=='basics')bits.push('Your room to spend changed from month to month. Keep that in mind when comparing two decisions.');
 const also=repeated.filter(k=>k!==focus);
 const list=also.length?'<div class="also">'+tag(pattern?'Also came up more than once':'Came up more than once')+
   '<ul>'+also.map(k=>'<li><span>'+habits[k].summary+'</span><span>'+amount(k)+'</span></li>').join('')+'</ul></div>':'';
 return '<section id="habits" class="habits" aria-label="What you reported over 90 days">'+
   '<div>'+tag(label)+'<h2>'+title+'</h2>'+bits.map(s=>'<p>'+s+'</p>').join('')+list+'</div>'+
   '<div class="insight">'+tag(pattern?'What this can cost you':'Something to consider')+
   '<blockquote>'+note+'</blockquote><a class="compare-link" href="#week">My seven-day challenge '+arr+'</a></div></section>';
}
function growthPlan(r){
 const {title,days}=r.practice;
 return '<section class="practice" id="week" aria-label="Your seven-day challenge">'+
   '<div class="moment">'+tag('Your seven-day challenge')+'<h2>'+title+'</h2>'+
   '<p>Try one small step a day. Check off each one here or save the week to your phone.</p>'+
   button('plan',down+' Save my week','primary')+
   '<p class="fine" id="plan-status" role="status">The image includes all seven steps. Refreshing, editing or starting over clears checkmarks.</p></div>'+
   '<div class="lesson">'+days.map((step,i)=>'<label><input type="checkbox" value="'+i+'"'+(checks.has(i)?' checked':'')+'><b>Day '+(i+1)+'</b><span>'+step+'</span></label>').join('')+
   '<p id="progress" role="status">'+progressText()+'</p></div></section>';
}
const checks=new Set();
const progressText=()=>checks.size===7?'All seven days complete. What will you keep doing?':checks.size+' of 7 complete';
function dimensionNote(group,labels){
 const {split,key,tally,signals}=group;
 const lead=split.length?names(split,labels)+' were close. Your answer to “'+signals.at(-1).name+'” put '+labels[key].name+' first.':
   labels[key].name+' came up most often in your choices.';
 return '<p>'+lead+'</p><ul class="tally">'+Object.keys(tally).sort((a,b)=>tally[b]-tally[a]).map(k=>
    '<li><strong>'+labels[k].name+'</strong><span>'+labels[k].value+'</span><b>'+tally[k]+'</b></li>').join('')+'</ul>';
}
function review(r){
 const signals=[...r.motivation.signals,...r.style.signals].sort((a,b)=>a.index-b.index);
 return '<details id="details"><summary>How did I get this result?</summary>'+
  '<p>The reason behind your first text counts, and the text itself sets the scene. Five choices reveal your motivation. Four others describe your decision style. Each choice counts once. A tie narrows the follow-up to the leading options. If the follow-up creates a tie, your answer to it decides.</p>'+
  dimensionNote(r.motivation,profiles)+dimensionNote(r.style,styles)+
  '<dl class="evidence">'+signals.map(s=>'<div><dt>'+s.name+' · '+(profiles[s.key]||styles[s.key]).name+'</dt><dd>'+s.reason+'</dd></div>').join('')+'</dl>'+
  '<p>Only “A few times” and “Often” count as repeated. We describe a habit as an obstacle only when you pick it in the last question. Your circumstances, skipped questions and recent habits never change your type or style.</p>'+
  '<p>This is a self-reflection exercise. It doesn’t measure your financial health or diagnose behavior.</p></details>'+
  '<details id="review"><summary>Review or change my answers</summary><p>Changing a choice may give you a different follow-up. Other answers stay in place.</p>'+
  answers.map((_,i)=>'<button class="edit" type="button" data-edit="'+i+'"><span><b>'+n(i+1)+' &nbsp; '+questionAt(i,answers).name+'</b>'+(i>=firstHabit&&i<count-1?questionAt(i,answers).prompt+'<br>':'')+currentLabel(i)+'</span><u>Edit</u></button>').join('')+'</details>';
}
function result(){
 if(editing&&original.some((v,i)=>answers[i]!==v))checks.clear();
 editing=false;original=null;
 const r=readout(answers),p=profiles[r.key],s=styles[r.style.key],b=behaviors[r.key];
 const [tool,path,intro]=r.practice.tool||[...p.tool,reflections[r.key].explore];
 const header='<section class="result-top"><div class="summary">'+sun+tag(r.motivation.split.length?'Your closest match':'Your money personality')+
   '<h1 tabindex="-1">The <em>'+p.name+'</em></h1>'+
   '<p class="motto">'+b.motto+'</p>'+
   '<p class="personality-definition">'+b.definition+'</p>'+
   '<div class="decision-style">'+tag('Your decision style · '+s.name)+
   '<p><span class="style-definition">'+s.method+'</span> '+combinations[r.key+r.style.key]+'</p></div>'+
   '<div class="toolbar"><a class="primary" href="#reading">Read my profile '+arr+'</a>'+button('save',down+' Save result card','plain')+'</div>'+
   '<p class="fine" id="card-status" role="status">Your card shows your type and decision style. Your habits stay private.</p></div>'+art(p.art)+'</section>';
 const detail='<div class="report" id="reading">'+examples(r)+profileReading(r)+habitReading(r)+growthPlan(r)+
   '<section class="action"><div>'+tag('A tool to explore')+'<p>'+intro+'</p></div>'+
   '<a class="primary" href="/tools/'+path+'">Open '+tool+' '+arr+'</a></section>'+
   '<section class="notes">'+review(r)+button('again','Retake the quiz','plain')+'</section></div>';
 show('finished',header+detail);
 byId('again').onclick=()=>{history.replaceState(history.state,'',location.href.split('#')[0]);start()};
 byId('save').onclick=()=>saveCard(p,s,b);
 byId('plan').onclick=()=>savePractice(p,r.practice);
 root.querySelectorAll('.lesson input').forEach(el=>el.onchange=()=>{
   if(el.checked)checks.add(Number(el.value));else checks.delete(Number(el.value));
   byId('progress').textContent=progressText();
 });
 root.querySelectorAll('[data-edit]').forEach(el=>el.onclick=()=>revisit(Number(el.dataset.edit)));
}

async function saveCard(p,style,b){
 const btn=byId('save'),status=byId('card-status');
 btn.disabled=true;
 try{
   const img=byId('scene');
   await img.decode();await document.fonts.ready;
   const c=document.createElement('canvas');c.width=c.height=1080;const x=c.getContext('2d');
   x.fillStyle='#fcf6e9';x.fillRect(0,0,1080,1080);
   const scale=Math.max(1080/img.naturalWidth,550/img.naturalHeight);
   x.save();x.beginPath();x.rect(0,390,1080,550);x.clip();
   x.drawImage(img,(1080-img.naturalWidth*scale)*.86,665-img.naturalHeight*scale/2,img.naturalWidth*scale,img.naturalHeight*scale);x.restore();
   x.textAlign='center';x.fillStyle='#875424';x.font='700 26px Journey';x.fillText('P Y M T W     /     M O N E Y   P E R S O N A L I T Y',540,104);
   x.fillStyle='#123f34';x.font='italic 105px Reset';x.fillText('The '+p.name,540,237);x.font='35px Journey';x.fillText('“'+b.question+'”',540,321,926);
   x.font='700 26px Journey';x.fillText(style.name+' decision style    /    pymtw.com',540,1012);x.strokeStyle='#b59060';x.lineWidth=2;x.strokeRect(25,25,1030,1030);
   const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download='PYMTW-'+p.name+'.png';a.click();
   status.textContent='Your card shows your type and decision style. Your habits stay private.';
 }catch{status.textContent='The card could not be saved. Please try again when the illustration has loaded.'}
 finally{btn.disabled=false}
}

// Fit the saved exercise to a single portrait image. Only include public
// profile copy and the practice. Quiz answers stay in memory in this tab.
function drawLines(ctx,text,baseline,style,size,maxRows){
 let lines;
 do{
   ctx.font=style.replace('SIZE',size+'px');
   lines=[''];
   for(const word of text.split(' ')){
     const i=lines.length-1, phrase=(lines[i]+' '+word).trim();
     if(ctx.measureText(phrase).width>898)lines.push(word);
     else lines[i]=phrase;
   }
   if(lines.length<=maxRows)break;
   size-=1;
 }while(size>28);
 // Avoid a lone word on the last line of a two-line headline.
 if(lines.length===2){
   const words=text.split(' ');
   let smallest=Infinity;
   for(let i=1;i<words.length;i++){
     const next=[words.slice(0,i).join(' '),words.slice(i).join(' ')];
     const width=Math.max(...next.map(s=>ctx.measureText(s).width));
     if(width<smallest){smallest=width;lines=next}
   }
 }
 const height=Math.round(size*(style.includes('Journey')?1.34:1.13));
 for(const line of lines){ctx.fillText(line,89,baseline);baseline+=height}
 return baseline-height;
}
async function savePractice(p,plan){
 const btn=byId('plan'),status=byId('plan-status');
 btn.disabled=true;
 try{
   const img=byId('scene');
   await img.decode();await document.fonts.ready;
   const paper=document.createElement('canvas');
   paper.width=1080;paper.height=1660;
   const ctx=paper.getContext('2d');
   ctx.fillStyle='#fffaf0';ctx.fillRect(0,0,1080,1660);
   const scale=Math.max(1080/img.naturalWidth,295/img.naturalHeight);
   const w=img.naturalWidth*scale,h=img.naturalHeight*scale;
   ctx.save();ctx.beginPath();ctx.rect(0,0,1080,295);ctx.clip();
   ctx.drawImage(img,(1080-w)*.82,(295-h)*.56,w,h);ctx.restore();
   ctx.fillStyle='#895122';ctx.font='700 26px Journey';
   ctx.fillText('PYMTW    /    THE '+p.name.toUpperCase()+'    /    7 DAYS',89,375);
   ctx.fillStyle='#133f35';
   drawLines(ctx,plan.title,464,'SIZE Reset',62,2);
   plan.days.forEach((step,i)=>{
     const y=568+i*139;
     ctx.fillStyle='#dae2d8';ctx.fillRect(89,y,900,2);
     ctx.fillStyle='#895122';ctx.font='700 22px Journey';
     ctx.fillText('DAY '+(i+1),89,y+38);ctx.fillStyle='#173f34';
     drawLines(ctx,step,y+84,'SIZE Journey',31,2);
   });
   ctx.fillStyle='#315b4d';ctx.font='600 24px Journey';ctx.fillText('Put Your Money to Work     /     pymtw.com',89,1592);
   ctx.strokeStyle='#a77d48';ctx.lineWidth=2;ctx.strokeRect(26,26,1028,1608);
   const link=document.createElement('a');
   link.href=paper.toDataURL('image/png');link.download='PYMTW-'+p.name+'-week.png';link.click();
   status.textContent='Your seven steps are in the image. Keep it somewhere private.';
 }catch{status.textContent='Couldn’t create the image. Wait for the illustration to load and try again.'}
 finally{btn.disabled=false}
}

start(false);
if(location.hash==='#types')typeGuide();
