// The seven actions are also printed on the private take-away.
const weekPlans={
 impulse:['Give the decision a night',[
  'Pick one kind of extra you sometimes buy in a hurry.',
  'Make a “maybe tomorrow” list on your phone.',
  'Put one tempting extra on the list, or use a past example.',
  'Look again. Do you still want it at the same price?',
  'Name one thing that money could do instead.',
  'Try the pause again, even if the item is on sale.',
  'Which decision felt better after a night’s sleep?']],
 avoid:['Make looking easier',[
  'Choose one bill or message you’ve been putting off.',
  'Set aside five quiet minutes to open it.',
  'Read just enough to find the next date that matters.',
  'Write down one question you still have.',
  'Find a person or a source that could answer it.',
  'Pick a time for your next five-minute check.',
  'What made it easier to look, even with work left to do?']],
 emotion:['Catch the moment before checkout',[
  'Remember a purchase you made after a difficult day.',
  'Name what you were hoping to feel afterward.',
  'Think of a free way to meet that need for ten minutes.',
  'Try it today, even if you feel fine.',
  'If the urge returns, pause and name the feeling first.',
  'Look back at the purchase. Did the relief last?',
  'What would you like to reach for next time?']],
 lifestyle:['Choose what the extra is for',[
  'Recall one small upgrade you made after earning more.',
  'Notice whether you still pay for it today.',
  'Write what you hoped the extra pay would make possible.',
  'Which upgrade would you happily choose again?',
  'Which one have you mostly stopped noticing?',
  'Finish “The next time I have extra, I’d like to…”',
  'What would make a bigger paycheck feel different?']],
 social:['Practice a smaller yes',[
  'Recall a time you spent more than felt comfortable.',
  'Name what you were afraid a smaller offer would mean.',
  'Pick a limit you’d feel comfortable saying out loud.',
  'Practice “I’d love to come. Could we try a picnic?”',
  'Think of a free way you’d enjoy showing up for someone.',
  'Try the invitation or rehearse it with a friend.',
  'What made it easier to include your own needs?']],
 restrict:['Decide what enough looks like',[
  'Recall a plan you could afford but felt guilty about.',
  'Write what you had already taken care of first.',
  'Name one condition that would make a yes feel okay.',
  'Check whether you’ve already met that condition.',
  'Imagine a friend in your place. What would you say?',
  'Revisit the decision. Either answer is okay.',
  'What helped you tell guilt apart from a real limit?']],
 basics:['Make the next week clearer',[
  'Name the most pressing essential expense.',
  'Write down its due date and where to ask questions.',
  'Note what income you expect before that date.',
  'Write down one uncertainty you’d like to clear up.',
  'List one person or service that might help you check.',
  'Pick one manageable next step and a time to take it.',
  'What feels clearer, and where would support help?']]
};
// One activity uses the visitor’s decision style. The final question
// reconnects that experiment to what the visitor values.
const byStyle={
 impulse:[1,{
   B:'Create a “sleep on it” list to check at breakfast.',
   O:'Start a list for tomorrow. Note the full price and the deal.',
   S:'Make a list for tomorrow with space for a second option.'}],
 avoid:[5,{
   B:'Attach your next five-minute check to an existing routine.',
   O:'Find a shortcut that will make the next check easier.',
   S:'Try two times for checking. Which felt easier to start?'}],
 emotion:[2,{
   B:'Pick a free ten-minute ritual for times like this.',
   O:'Find a free way to get the part of the treat you value most.',
   S:'Think of two free ways to meet that need. Choose one.'}],
 lifestyle:[5,{
   B:'Pick one question to ask each payday before an upgrade.',
   O:'Find a smaller version of an upgrade you’d still enjoy.',
   S:'Compare keeping one upgrade with your original plan.'}],
 social:[4,{
   B:'Think of a low-cost invitation you could make a tradition.',
   O:'Find a cheaper version that keeps your favorite part.',
   S:'Compare two invitations for cost, time and company.'}],
 restrict:[4,{
   B:'Write a rule for when you can stop rechecking the cost.',
   O:'Name what you would get for the price, beyond the item.',
   S:'List what you gain and lose with both a yes and a no.'}]
};
const lastDay={
 impulse:{A:'What did waiting a day change about your goal?',P:'Did pausing change how you felt about what was left?',E:'What choice did waiting keep open for you?',C:'Did you prefer the item or a chance to spend time together?'},
 avoid:{A:'What can you plan more clearly now?',P:'Did knowing the next date make the week feel less uncertain?',E:'Which options can you still choose between?',C:'What feels easier to talk about now that you’ve looked?'},
 emotion:{A:'What reward felt good without delaying your goal?',P:'What gave you comfort without adding a new worry?',E:'Which choice still felt like yours the next morning?',C:'Was there a moment when company was what you wanted?'},
 lifestyle:{A:'Which upgrade would you trade for an earlier finish?',P:'How much breathing room did the extra pay really buy?',E:'What would you like to leave uncommitted next time?',C:'Which upgrade gave you more time with someone you love?'},
 social:{A:'What could you offer while keeping your goal on track?',P:'Which offer would feel comfortable the morning after?',E:'Which invitation left room for a plan of your own?',C:'When did you feel close without having to cover the bill?'},
 restrict:{A:'How will you know when a goal is ready to enjoy?',P:'What would tell you that you’ve prepared enough?',E:'When do you want to use the options you’ve kept open?',C:'What would make it easier to join in without guilt?'}
};
const aims={
 A:['Put one goal on the calendar','Name a goal you’d like to bring within reach.','Write the smallest sign you’re getting closer.','What moved you closer without crowding out today?'],
 P:['Define a little breathing room','Name one surprise you’d like to feel ready for.','What would make you feel prepared enough?','When could you let yourself stop checking?'],
 E:['Keep one choice open','Name something you want the freedom to say yes to.','What would you need to leave open for it?','Which small choice gave you the most freedom?'],
 C:['Make room for time together','Name someone you’d like to spend more time with.','Imagine an invitation that feels easy for both of you.','When did you feel closest, and what did it cost?']
};
const experiments={
 B:['Choose a small routine you could easily repeat.','Give one rule a day off. Does it still earn its place?','Attach the useful part to an ordinary weekly task.'],
 O:['Name one cost you could avoid without losing value.','Give yourself five minutes to find a good enough deal.','Compare the saving with the time you spent on it.'],
 S:['Write down two ways you could make it work.','Choose the one detail that would change your mind.','Set a time to stop comparing and make the call.']
};
const tools={
 avoid:['Money Checkup','checkup/','Get a short list of things to check, starting wherever feels manageable.'],
 lifestyle:['Subscription Leak Finder','subscription-leak-finder/','Look at what your recurring upgrades add up to in a year.'],
 basics:['Paycheck Decoder','paycheck-decoder/','If you get a pay stub, trace the difference between your pay and what reaches your account.'],
 impulse:['Money Timeline','money-timeline/','Try a goal with two different monthly amounts and see how the date changes.'],
 social:['7-Day Money Reset','money-reset/','Make time for your own priorities with one guided money task a day.'],
 emotion:['7-Day Money Reset','money-reset/','Give yourself a few quiet minutes with a different money task each day.'],
 restrict:['Money Timeline','money-timeline/','Choose something you want to enjoy and explore when you could have it covered.']
};
export function practiceFor(key,style,focus){
 const [title,start,measure,finish]=aims[key];
 const [habit,stretch,review]=experiments[style];
 const keep=focus!=='grow';
 const days=[start,measure,keep?'Recall one decision that worked well for you.':'Recall a decision you’d like to make differently.',
  keep?habit:stretch,'Try it on a small decision, real or imagined.',review,finish];
 const [heading,base]=weekPlans[focus]||[title,days];
 const steps=base.slice();
 if(byStyle[focus]){
   const [day,choices]=byStyle[focus];
   steps[day]=choices[style];
   steps[6]=lastDay[focus][key];
 }
 return {title:heading,days:steps,tool:tools[focus]};
}
