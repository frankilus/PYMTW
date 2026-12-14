import {behaviors,contrastFor} from './behaviors.js';
import {profiles,styles} from './profiles.js';

const ordered=Object.keys(behaviors);
const guideArrow='<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>';
const symbolFor=key=>'<svg class="type-icon" aria-hidden="true" viewBox="0 0 28 28" width="29" height="29" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.55"><path d="'+behaviors[key].symbol+'"/></svg>';
const situations=[
 ['question','The first question'],
 ['extra','An extra $300 after bills'],
 ['trip','Booking a weekend away'],
 ['pressure','Under pressure']
];
const guideSelect=(id,description)=>'<label class="pick-style"><span class="sr-only">'+description+'</span><select id="'+id+'">'+
 ordered.map(k=>'<option value="'+k+'">'+profiles[k].name+'</option>').join('')+
 '</select><svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M2 5l6 6 6-6"/></svg></label>';
export function guideMarkup(hasResult,scene){
 const choices=ordered.map(k=>'<button type="button" class="type-option" data-type="'+k+'" aria-pressed="false" aria-controls="comparison">'+
   symbolFor(k)+'<span><b>'+profiles[k].name+'</b>'+behaviors[k].short+'</span>'+guideArrow+'</button>').join('');
 return '<div class="guide-head">'+scene+'<div class="guide-intro"><div class="q-tag">Money personality &nbsp; / &nbsp; Type guide</div>'+
  '<h1 tabindex="-1">The four <em>money personalities</em></h1>'+
  '<p>Two people can save the same $300 for very different reasons. See what drives each type, then explore how they make decisions.</p>'+
  '<button id="leave-guide" class="primary" type="button">'+(hasResult?'Back to my result':'Take the quiz')+guideArrow+'</button></div></div>'+
  '<div class="type-layout"><section class="type-list"><h2>Choose a type</h2><div class="type-buttons">'+choices+'</div></section>'+
  '<section class="type-compare" id="comparison" aria-label="Compare two money personalities">'+
  '<div class="guide-top"><h2 tabindex="-1">Compare two types</h2><p>Change either name to see how the same decision plays out.</p></div>'+
  '<div class="type-pickers">'+guideSelect('first-type','First personality')+guideSelect('other-type','Second personality')+'</div>'+
  '<div id="behavior-table" aria-live="polite" aria-atomic="true"></div>'+
  '<button type="button" id="guide-foot" class="plain">'+(hasResult?'Back to my result':'Find my type')+guideArrow+'</button></section></div>'+
  '<section class="decision-guide"><div class="q-tag">Three decision styles</div><h2>How would you book the trip?</h2>'+
  '<p>Any of the four personalities can use any of these approaches. Your style describes how you go about a choice.</p>'+
  '<div class="style-grid">'+Object.values(styles).map(s=>'<div><h3>'+s.name+'</h3><p>'+s.method+'</p><p>'+s.example+'</p></div>').join('')+'</div></section>'+
  '<p class="guide-note">You may recognize yourself in several types. These describe patterns you can notice and change. Your recent habits come from a separate set of questions. The quiz is a reflection exercise.</p>';
}
export function bindGuide(host,key,other,leave){
 const first=host.querySelector('#first-type'),second=host.querySelector('#other-type');
 const pane=host.querySelector('#comparison');
 const buttons=host.querySelectorAll('[data-type]');
 const output=host.querySelector('#behavior-table');
 function refresh(){
   const a=first.value,b=second.value;
   buttons.forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.type===a)));
   const cell=(k,field)=>'<td>'+(field==='question'?'“'+behaviors[k][field]+'”':behaviors[k][field])+'</td>';
   output.innerHTML='<table class="compare-table"><caption class="sr-only">'+profiles[a].name+' and '+profiles[b].name+'</caption>'+
     '<thead class="sr-only"><tr><th scope="col">'+profiles[a].name+'</th><th scope="col">'+profiles[b].name+'</th></tr></thead>'+
     situations.map(([field,label])=>'<tbody><tr><th scope="rowgroup" colspan="2">'+label+'</th></tr>'+
       '<tr class="case-'+field+'">'+cell(a,field)+cell(b,field)+'</tr></tbody>').join('')+
     '</table><div class="distinction"><div class="q-tag">The difference</div><p>'+contrastFor(a,b)+'</p></div>';
   for(const select of [first,second]){
     const opposite=select===first?second:first;
     for(const opt of select.options)opt.disabled=opt.value===opposite.value;
   }
 }
 function compare(a,b){
   first.value=a;
   second.value=b;
   refresh();
 }
 first.onchange=second.onchange=refresh;
 for(const el of buttons)el.onclick=()=>{
   const chosen=el.dataset.type;
   compare(chosen,behaviors[chosen].peer);
   if(getComputedStyle(host.querySelector('.type-layout')).display==='block'){
     pane.querySelector('h2').focus({preventScroll:true});
     pane.scrollIntoView({block:'start'});
   }
 };
 host.querySelector('#leave-guide').onclick=host.querySelector('#guide-foot').onclick=leave;
 compare(key,other);
}
