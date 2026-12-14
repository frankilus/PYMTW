// A frequency is self-reported. Only the final question connects it to a
// consequence. Neither the personality nor the style can set a habit flag.
export const habits={
 impulse:{
   summary:'Regretting a quick purchase',
   name:'Impulse buying',art:'bridge',title:'The deal ends at midnight.',
   setup:'Think about extras you bought on the spot, online or in a store. Leave out anything you needed urgently.',
   prompt:'How often did you buy first and wish you’d waited?',
   reason:'you bought something on the spot and later wished you’d waited',
   choice:'Buying before I’d thought it through',
   tension:{
     A:'A quick yes can quietly move a finish date. How would the purchase feel if the price tag showed the extra days you’d have to wait?',
     P:'The checkout takes seconds. Rebuilding the cushion you wanted to keep can take much longer.',
     E:'Saying yes in the moment can feel like freedom. A few quick purchases can end up deciding what you’ll have to say no to next weekend.',
     C:'An unplanned purchase can come out of the same money you hoped to use for time together. Which would you choose if both were on the table?'
   }
 },
 avoid:{
   summary:'Delaying a money check',
   name:'Financial avoidance',art:'light',title:'“I’ll open it tomorrow.”',
   setup:'Think of a bill or a message about money. Focus on when you looked at it. Whether you had the money to pay is a separate question.',
   prompt:'How often did you put off looking because you dreaded what you might see?',
   reason:'you delayed checking a bill or balance because you dreaded the answer',
   choice:'Putting off a money check',
   tension:{
     A:'A goal is easier to picture than a balance you’re worried about. Waiting to look can leave you planning around an old number.',
     P:'Leaving the message unopened can buy a quiet evening. It can also take away the advance warning that helps you feel secure.',
     E:'Avoiding a difficult number can feel like keeping the day yours. A deadline you discover late can leave you with fewer choices.',
     C:'It can be easy to say yes to plans before you’ve looked at the numbers. Checking early gives you time to suggest something everyone can manage, including you.'
   }
 },
 emotion:{
   summary:'Spending to change a mood',
   name:'Emotional spending',art:'lake',title:'Some days call for a treat.',
   setup:'Think about times you felt stressed, lonely or bored. A planned treat that you enjoyed can stay off this list.',
   prompt:'How often did you spend more than you meant to, mainly to change how you felt?',
   reason:'you spent more than you meant to to change how you felt',
   choice:'Spending to change my mood',
   tension:{
     A:'The goal you’re working toward may feel a long way off after a hard day. A purchase offers an immediate reward, even when it makes the longer wait feel worse.',
     P:'A purchase can make a hard day feel easier. If it leaves you worried about your balance afterward, the relief may run out before the worry does.',
     E:'A rough day can end up choosing where your money goes. What would you want that money to make possible on a day when you already felt good?',
     C:'Sometimes the treat you want is company. When that’s true, a purchase can leave both the need for connection and the cost of getting together unresolved.'
   }
 },
 lifestyle:{
   summary:'Upgrading after a pay increase',
   name:'Lifestyle inflation',art:'house',title:'The bigger paycheck arrives.',
   setup:'Think only of paydays with extra income after essentials. Exclude higher rent, groceries and other unavoidable costs.',
   prompt:'How often did new everyday upgrades use up extra pay you’d meant for something else?',
   reason:'you used extra pay for everyday upgrades instead of what you had in mind',
   choice:'Letting everyday upgrades absorb extra pay',
   na:'I had no extra pay, or I’d rather skip.',
   tension:{
     A:'A raise can bring a goal closer, but an upgrade that repeats every month can leave the date just as far away.',
     P:'Higher pay can feel like a bigger safety margin. When a new expense grows with it, the amount you can count on in a hard month may barely change.',
     E:'Each new monthly commitment gives a piece of your next paycheck a job. You may earn more and still have little extra room to change plans.',
     C:'A more expensive routine can crowd out the visits you hoped the extra pay would cover. Which upgrade actually brings you closer to someone?'
   }
 },
 social:{
   summary:'Going past a limit for others',
   name:'Financial overextension',art:'bridge',title:'“Don’t worry, I’ve got it.”',
   setup:'Think of optional gifts, outings or picking up the tab. Leave out essential care and household responsibilities.',
   prompt:'How often did you spend beyond your limit to keep up or avoid disappointing someone?',
   reason:'you went past your limit to keep up or avoid disappointing someone',
   choice:'Spending past my limit for other people',
   tension:{
     A:'A yes at the table can quietly become a delay in a plan only you know about. What would you say if your own goal had a seat at dinner?',
     P:'A quick “I’ve got it” can make everyone else comfortable while you carry the worry about what’s left.',
     E:'It’s hard to keep your options open when someone else’s invitation keeps setting your budget. A smaller yes can leave a weekend of your own.',
     C:'Picking up the bill can spare a friend an awkward moment. If it makes you dread the next invitation, the cost is coming out of the very closeness you wanted.'
   }
 },
 restrict:{
   summary:'Passing up an affordable plan',
   name:'Excessive restriction',art:'lake',title:'You’d already made room for it.',
   setup:'Think of something you wanted and could comfortably afford after essentials and commitments. Leave out anything that no longer felt worth it.',
   prompt:'How often did guilt alone stop you from going ahead?',
   reason:'you passed on something affordable that you still wanted because spending felt wrong',
   choice:'Feeling guilty about spending I could afford',
   na:'I didn’t have that room, or I’d rather skip.',
   tension:{
     A:'Saving for a goal can become so satisfying that using the money feels like losing progress. What was the finish line meant to let you do?',
     P:'You can meet every condition you set for feeling safe and still move the line. What would tell you that your preparation had done its job?',
     E:'Keeping your options open has a cost if you rarely feel allowed to use them. Which opportunity would you regret letting pass?',
     C:'It can be hard to spend even on something you planned for. When guilt decides for you, an affordable chance to be together can slip by.'
   }
 }
};
export const habitKeys=Object.keys(habits);
export const frequency={never:'Never',once:'Once',few:'A few times',often:'Often',skip:'Doesn’t apply, or I’d rather skip.'};
export function habitQuestion(key){
 const h=habits[key];
 return {name:h.name,art:h.art,title:h.title,setup:h.setup,prompt:h.prompt,
   time:'Your last 90 days',format:'frequency',stamp:key,
   options:Object.entries({...frequency,skip:h.na||frequency.skip})};
}
export function closing(repeated,contextKey){
 const constraints=contextKey==='tight'||contextKey==='varies';
 const options=repeated.map(k=>[k,habits[k].choice]);
 if(constraints)options.push(['basics','Finding room for the basics']);
 if(repeated.length){
   options.push(['none','None of these got in the way.'],['skip','I’d rather skip this.']);
 }else{
   options.push(['keep','Keep doing something that worked.'],['grow','Try a different way to make a decision.']);
 }
 return {name:repeated.length?'What got in the way':'Your next week',
   title:repeated.length?'What got in the way?':'What would help this week?',
   time:'One last thought',art:'light',format:'closing',prop:'envelope',
   setup:repeated.length?'Think about what you wanted your money to do over the last 90 days. Something can happen more than once without being a problem.':'You can try a small experiment without spending a dollar. Pick the direction that feels most useful right now.',
   prompt:repeated.length?'Which one got in the way most?':'Where would you like to start?',options};
}
