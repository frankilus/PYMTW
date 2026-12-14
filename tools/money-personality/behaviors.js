// All four types are described using the same everyday decisions. The
// comparison is illustrative, independent of which answers the visitor gave.
export const behaviors={
 A:{
   focus:'Achievement', peer:'P', 
   short:'Works backward from a goal and a date.',
   motto:'You start with a goal and work backward.',
   definition:'Seeing progress keeps you motivated. When you weigh a purchase, you think about how it might shift the date you’ve set. Saving an extra $300 might mean, “We can book that trip a month sooner.”',
   question:'When will I reach my goal?',
   extra:'Puts it toward a trip and checks how much sooner they can book.',
   trip:'Sets a target for the trip and works out how much to save each payday.',
   pressure:'May turn down a rare invitation just to stay on schedule.',
   symbol:'M4 25 14 4l10 21M14 2v5M8 16q6 5 12 0M4 21v5m20-5v5M12 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0'
 },
 P:{
   focus:'A safety margin', peer:'E',
   short:'Checks what’s left for an unexpected bill.',
   motto:'You want to know you’ll be okay if something goes wrong.',
   definition:'Before you spend, you think about what you’d have left if a surprise bill arrived. An extra $300 can mean the relief of knowing a car repair won’t throw off the rest of your month.',
   question:'What if something goes wrong?',
   extra:'Keeps it within reach in case the car needs a repair.',
   trip:'Checks the cancellation policy and what would be left for emergencies.',
   pressure:'May keep raising the amount that would feel safe enough to spend.',
   symbol:'M14 2 24 6v7q0 8-10 13Q4 21 4 13V6L14 2ZM9 13l3 3 7-7'
 },
 E:{
   focus:'Freedom to choose', peer:'P',
   short:'Keeps time and money free to change plans.',
   motto:'You want the freedom to change course.',
   definition:'You judge a money decision by the choices it leaves open. You might keep $300 free for a last-minute trip. Even if you stay home, it matters that you could have gone.',
   question:'What will I still be free to do?',
   extra:'Keeps it within reach in case a last-minute trip comes up.',
   trip:'Books a flexible fare and leaves a day open to decide on the spot.',
   pressure:'May wait so long to commit that the choice disappears.',
   symbol:'M14 2a12 12 0 1 0 0 24 12 12 0 1 0 0-24ZM20 8l-4 8-8 4 4-8zM12 12l4 4'
 },
 C:{
   focus:'Connection', peer:'E',
   short:'Chooses what helps people spend time together.',
   motto:'You see money as a way to bring people together.',
   definition:'You notice when the cost of a plan puts it out of someone’s reach. An extra $300 might mean covering your brother’s train fare so the whole family can be together.',
   question:'Who gets to be part of this?',
   extra:'Plans a meal for friends who haven’t all been together in months.',
   trip:'Asks what everyone can comfortably spend before choosing a place.',
   pressure:'May quietly cover the difference to avoid an awkward conversation.',
   symbol:'M6 10a4 4 0 1 0 8 0 4 4 0 1 0-8 0M2 24q0-7 8-7t8 7M18 6a4 4 0 0 1 0 8m2 3q6 1 6 7'
 }
};

// Each pair has a concrete test for telling the two motives apart.
export const differences={
 AC:'With a reunion coming up, the Architect asks when the trip can be paid for. The Connector asks which plans would let everyone come.',
 AE:'The Architect likes to know when the trip will happen. The Explorer likes to know the dates can still change.',
 AP:'Both might save the whole $300. The Architect has a date for using it. The Protector wants it ready for a surprise.',
 CE:'Both might buy a last-minute ticket. The Connector goes because a friend will be there. The Explorer goes because the evening is wide open.',
 CP:'Both may suggest a less expensive dinner. The Connector wants everyone to feel included. The Protector wants money left for whatever comes next.',
 EP:'Both keep cash available. The Protector wants to handle an unexpected expense. The Explorer wants to say yes to an unexpected opportunity.',
};
export const contrastFor=(a,b)=>differences[[a,b].sort().join('')];

