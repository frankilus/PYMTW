import {invite,second,weekend,lastMotive,lastStyle,context} from './story.js';
import {profiles,styles} from './profiles.js';
import {habits,habitKeys,habitQuestion,closing} from './habits.js';
import {practiceFor} from './practice.js';

export const count=12+habitKeys.length;
export const firstHabit=11;
const groups={
  motivation:{scenes:[1,2,4,6],anchor:8,base:lastMotive,labels:profiles},
  style:{scenes:[3,5,7],anchor:9,base:lastStyle,labels:styles}
};
function tallyFor(indices,labels,values){
 const tally=Object.fromEntries(Object.keys(labels).map(k=>[k,0]));
 indices.forEach(i=>tally[values[i]]++);
 const high=Math.max(...Object.values(tally));
 return {tally,leaders:Object.keys(tally).filter(k=>tally[k]===high)};
}
function decidingQuestion({scenes,labels,base},values){
 const {leaders}=tallyFor(scenes,labels,values);
 if(leaders.length===1)return base;
 return {...base,options:base.options.filter(([k])=>leaders.includes(k))};
}
function repeats(values){
 return habitKeys.filter((_,i)=>['few','often'].includes(values[i+firstHabit]));
}
export function questionAt(i,values){
 if(i===0)return invite;
 if(i===1)return second(values[0]);
 if(i===5){
   const fortunes={P:'Your first surprise bill has claws.',A:'Your vacation fund meets a lobster.',C:'You’ll tell this story at every reunion.',E:'Your year off starts with tacos.'};
   return {...weekend[i-2],title:fortunes[values[4]]};
 }
 if(i===7){
   const replies={A:'“July? We’ll need a lot of butter.”',P:'“We can always start with one tray.”',C:'“I’m making matching aprons.”',E:'“One Saturday it is!”'};
   return {...weekend[i-2],reply:replies[values[6]]};
 }
 if(i<8)return weekend[i-2];
 if(i===8)return decidingQuestion(groups.motivation,values);
 if(i===9)return decidingQuestion(groups.style,values);
 if(i===10)return context;
 if(i<count-1)return habitQuestion(habitKeys[i-firstHabit]);
 return closing(repeats(values),values[10]);
}
// A split on the weekend narrows the follow-up to tied answers. If a
// follow-up creates a tie, the preference the visitor just stated wins.
function dimension(group,values){
 const {scenes,anchor,labels}=group;
 const initial=tallyFor(scenes,labels,values);
 const {tally,leaders}=tallyFor([...scenes,anchor],labels,values);
 const key=leaders.length===1?leaders[0]:values[anchor];
 const split=initial.leaders.length>1?initial.leaders:leaders.length>1?leaders:[];
 const signals=[...scenes,anchor].map(i=>{
   const q=questionAt(i,values);
   const [id,,reason]=q.options.find(([k])=>k===values[i]);
   return {name:q.name,key:id,reason,index:i};
 });
 return {key,tally,split,signals};
}
export function readout(values){
 const motivation=dimension(groups.motivation,values),style=dimension(groups.style,values);
 const repeated=repeats(values);
 const focus=values[count-1],contextKey=values[10];
 const answered=habitKeys.filter((k,i)=>values[i+firstHabit]!=='skip');
 const pattern=repeated.includes(focus)?habits[focus]:null;
 const practice=practiceFor(motivation.key,style.key,focus);
 return {motivation,style,key:motivation.key,repeated,focus,contextKey,pattern,answered,practice};
}
// A changed prompt may require a fresh answer even if the previous option
// is still available. Cosmetic responses to earlier scenes don't count.
export function affected(values,previous){
 const changed=[];
 if(values[0]!==previous[0])changed.push(1);
 if(!changed.length||values[1]){
   for(const i of [8,9,count-1]){
     const signature=v=>questionAt(i,v).options.map(([id])=>id).join('|');
     if(signature(values)!==signature(previous))changed.push(i);
   }
 }
 return changed;
}
