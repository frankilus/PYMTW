// The first text sets up the scene. Its follow-up is the only vote for that scene.
export const scenes = {
  light: '/tools/v7/lighthouse.webp',
  lake: '/assets/home/horizon.webp',
  bridge: '/assets/bitcoin-home/bridge.webp',
  house: '/tools/family-binder/cottage.webp'
};

export const invite = {
  name:'The group chat', time:'Friday · 5:12 pm', art:'light', format:'text',
  title:'Your favorite band. Tonight.',
  setup:'Sam texts, “They just released more tickets! $85 each. Are we doing this?” You’d have to borrow from your vacation fund.',
  prompt:'What do you send?',
  options:[
    ['go','I’m in. Prepare to hear me sing every word.'],
    ['cheap','How bad are the cheap seats?'],
    ['pass','I’ll sit this one out. Call me during our song.']
  ]
};

const motives = {
  go:[
    ['C','We’ve been singing these songs in the car for years.','You’d dip into the vacation fund for a song you and Sam have sung a hundred times.'],
    ['E','I’ve had enough Fridays on the couch.','You were ready to trade another quiet Friday for a story to tell.'],
    ['A','One extra week of saving. Worth it.','You could say yes once you knew how long it would take to put the $85 back.'],
    ['P','I checked. There’s still plenty for a rainy day.','You checked your cushion before you bought a ticket.']
  ],
  cheap:[
    ['C','I’d sit behind a pole if we were all there.','Sitting together mattered more to you than seeing the stage.'],
    ['E','Cheaper seats leave room for a little mischief after.','A cheaper ticket kept the rest of your night open.'],
    ['A','I want the show and the same vacation date.','You went looking for a ticket that would keep the trip on schedule.'],
    ['P','I’d like a little more breathing room on Monday.','Cheaper seats would leave you a little more breathing room after the weekend.']
  ],
  pass:[
    ['C','That trip is my chance to see people I miss.','The concert lost out to a chance to see someone you miss.'],
    ['E','Honestly? An empty evening sounds incredible.','An evening with no commitments was worth more to you than the ticket.'],
    ['A','I’ve had that departure date circled for months.','You kept the $85 right where it was so the trip would stay on schedule.'],
    ['P','I’d spend the whole encore thinking about my balance.','You could pay for the ticket, but the smaller cushion would follow you into the show.']
  ]
};

export function second(reply){
  const sent=invite.options.find(([key])=>key===reply)[1];
  const response={go:'“Already warming up.”',cheap:'“We’ll have a lovely view of a pole.”',pass:'“You’re getting the entire encore.”'};
  return {name:'The unsent text',time:'Friday · 5:13 pm',art:'light',format:'thought',
    title:'What didn’t you text?',
    setup:'You sent “'+sent+'”',reply:response[reply],
    prompt:'Which thought stayed in your head?',options:motives[reply]};
}

// Every scene in a dimension offers every option in that dimension once.
// Rotate their positions across the four motivation and three style scenes.
export const weekend=[
  {
    name:'The bike sale',time:'Saturday · 9:05 am',art:'house',
    title:'Your clothes rack just sold for $180.',
    setup:'Technically, it was an exercise bike. The buyer hands you the cash.',
    prompt:'What’s your first thought?',
    options:[
      ['A','That gets me one hotel night closer to my trip.','You measured the $180 in nights of vacation.'],
      ['P','That’ll take the sting out of the next car repair.','You pictured the next repair before the cash was even in your pocket.'],
      ['C','Brunch is on me. Who’s awake?','You turned an old bike into an invitation to brunch.'],
      ['E','I’ll keep it for a weekend when I feel like getting away.','You set the cash aside so you could leave town on a whim.']
    ]
  },
  {
    name:'The extra shift',time:'Saturday · 11:30 am',art:'bridge',
    title:'Your boss wants to buy your Sunday.',
    setup:'Six hours for $250. You had big plans involving pancakes and absolutely nothing else.',
    prompt:'How do you decide?',
    options:[
      ['S','Count the commute, too. Is it worth the whole day?','You counted the commute when you put a price on Sunday.'],
      ['B','I have a rule for extra shifts. I’ll stick to it.','You used a standing rule to decide about the shift.'],
      ['O','Could I get the same pay for a shorter shift?','You looked for a way to earn the same $250 in fewer hours.']
    ]
  },
  {
    name:'The fortune machine',time:'Saturday · 3:20 pm',art:'lake',format:'cards',
    title:'One quarter. One superpower.',
    setup:'A fortune machine on the pier offers one glimpse into your financial future.',
    prompt:'Which card do you turn over?',
    options:[
      ['P','The next surprise bill, a month early.','You spent your glimpse of the future on an early warning.','shield'],
      ['A','The day I can afford my biggest dream.','You used your glimpse of the future to put a date on a dream.','calendar'],
      ['E','The first day I could take a whole year off.','You wanted to know when a year off could be yours.','paths'],
      ['C','The trip my favorite people will talk about forever.','You wanted a preview of a memory you could share.','people']
    ]
  },
  {
    name:'The dinner bill',time:'Saturday · 8:45 pm',art:'light',
    title:'You had tacos. Sam had lobster.',
    setup:'Your tacos cost $32. Split the bill and it’s $58 each. Sam asks, “How should we do this?”',
    prompt:'What do you reach for first?',
    options:[
      ['B','Our usual rule. We each cover what we ordered.','You reached for a rule you could use at every dinner.'],
      ['O','That two-for-one offer in my inbox. Does it work on lobster?','You looked for a way to bring the total down.'],
      ['S','Last week Sam paid. Would splitting it even things out?','You considered what happened last time before settling this bill.']
    ]
  },
  {
    name:'The brownie pitch',time:'Saturday · 9:10 pm',art:'house',format:'text',
    title:'Sam has a business plan. It’s mostly butter.',
    setup:'“Let’s sell my brownies at the market. Four Saturdays, $200 each to get started. Partners?”',
    prompt:'What matters most as you text back?',
    options:[
      ['E','Can we try just one Saturday and see how we feel?','You wanted to keep the rest of your Saturdays open.'],
      ['C','Four Saturdays together? I’m already naming the brownies.','The best part of the pitch was four Saturdays with Sam.'],
      ['P','If we sell nothing, can I still cover a surprise bill?','You wanted to know you’d be okay even if the brownies didn’t sell.'],
      ['A','Could we make enough for that trip by July?','You saw a way for Saturday mornings to pay for a trip.']
    ]
  },
  {
    name:'The free trial',time:'Sunday · 8:02 pm',art:'lake',
    title:'Deep breaths. That’ll be $96.',
    setup:'Your meditation app just renewed. You got a refund, but you do like the sleep stories.',
    prompt:'What happens next?',
    options:[
      ['O','Hunt for a cheaper way to get the same stories.','You wanted to keep the sleep stories for a better price.'],
      ['S','Compare the app with a podcast for a few nights.','You wanted to try an alternative before choosing a subscription.'],
      ['B','Set a reminder to review subscriptions every payday.','You gave subscription checks a regular spot on payday.']
    ]
  }
];
export const lastMotive={
  name:'The raffle',time:'Monday · 8:00 am',art:'lake',prop:'envelope',
  title:'You won the $300 raffle.',
  setup:'Fast-forward a week. You’re glad you won because of what the money made possible.',
  prompt:'Which ending feels most like you?',
  options:[
    ['C','I got everyone around the same table for once.','You used the prize to get everyone around one table.'],
    ['P','A surprise bill came. For once, it was covered.','You valued the relief of having a surprise bill covered.'],
    ['E','I could say yes to a last-minute getaway.','You wanted the freedom to take a last-minute trip.'],
    ['A','I moved a goal I care about a month closer.','You measured the prize in time gained toward a goal.']
  ]
};
export const lastStyle={
  name:'The replay',time:'Monday · 8:05 am',art:'bridge',prop:'reel',
  title:'If you could replay one decision…',
  setup:'Think of the last big purchase you made. You get a second chance to make the call.',
  prompt:'What would help you feel ready to decide?',
  options:[
    ['O','Knowing I found the best deal on what I wanted.','You wanted to know you’d found the best deal.'],
    ['B','A simple rule I’d be happy to use again.','You wanted a rule you could use next time, too.'],
    ['S','Seeing what I’d gain and give up with each option.','You wanted to see the trade-offs side by side.']
  ]
};
export const context={
  name:'Your circumstances',time:'Your last 90 days',art:'house',
  title:'How much room did you have?',
  setup:'Back to real life. Think about the last three months, including any changes in income or rising costs.',
  prompt:'After housing, food and other essentials…',
  options:[
    ['room','I usually had money left to make choices.'],
    ['varies','It changed a lot from month to month.'],
    ['tight','There was little left, or even the basics were hard to cover.'],
    ['skip','I’d rather skip this.']
  ]
};
