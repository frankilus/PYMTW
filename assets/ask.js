// Local topic guide. Never read input fields outside this dialog or send a question.
(()=>{
if(document.querySelector('pymtw-ask')||window.top!==window.self)return
const page=location.pathname.replace(/index[.]html$/,'')
const web='https://pymtw.com',shop='https://pymtw-household.vercel.app'
const guides=[
['/bitcoin/','#understand','Which Bitcoin path should I take?','Start with Understand for the basics. Evaluate helps you weigh trade-offs. Protect covers access and recovery if you already hold bitcoin.','path stage start begin choose understand'],
['/bitcoin/','#evaluate','How can I weigh the trade-offs?','Evaluate links to a money checkup, an exchange guide and a recurring purchase example. Start with the checkup if you are unsure how Bitcoin fits alongside other goals.','evaluate risks risk weigh'],
['/bitcoin/','#protect','Where can I learn about recovery?','Protect explains how to plan for lost access, compare wallets and help your family locate records without sharing private keys here.','protect plan family household'],

['/start-here.html','#record','Who keeps the payment history?','Computers around the world keep copies of the shared payment history. This record is called the blockchain.','blockchain record ledger history tracks'],
['/start-here.html','#payment','How does a payment work?','A wallet signs the payment. Computers check that signature and whether the bitcoin is available to spend. A confirmed payment cannot simply be cancelled.','transaction send payment double spend twice reverse cancel'],
['/start-here.html','#keys','What does a wallet hold?','A wallet manages keys that let you spend bitcoin. If you manage your own keys, losing your phone without a way to recover access can mean losing access permanently.','wallet keys recover phone lost'],
['/whitepaper.html','#wp-section-0','Where should I start reading?','Start with the abstract for the idea behind peer-to-peer payments. Read the explanation under the original text before continuing to Transactions.','whitepaper paper abstract satoshi proposal original pdf'],
['/whitepaper.html','#wp-section-2','What is a digital signature?','A signature lets others check that the holder of a key authorized a transaction. You don’t need to share a private key to show that a payment was authorized.','signatures digital signature'],
['/videos.html','#cat-essentials','Which video should I watch first?','Begin with Bitcoin Essentials. If you already know what a wallet does, the technical collection goes further into how the network works.','videos beginner watch basics start'],
['/videos.html','#cat-technical','Where are the technical videos?','The technical collection goes deeper into how Bitcoin works. You can also search by creator or topic near the top of the library.','technical advanced search'],
['/bitcoin-on-exchange.html','#guide-section-1','Who controls bitcoin on an exchange?','When an exchange holds the keys, you rely on it for access and withdrawals. With self-custody, you take on responsibility for securing and recovering the keys.','exchange custody withdrawals control'],
['/bitcoin-on-exchange.html','#guide-section-3','How can I compare custody options?','Compare who authorizes a withdrawal, how you would regain access and what could happen if a provider became unavailable.','compare tradeoffs options'],
['/dca.html','#monthly','What does DCA mean?','Dollar-cost averaging means making regular purchases over time. Here, the monthly amount repeats while the initial amount is a one-time starting purchase.','dca recurring averaging monthly initial contributions'],
['/dca.html','#results-section','Are these actual returns?','This calculator uses illustrative monthly prices. The result shows how the example plays out and cannot predict future returns.','returns historical prices actual example results'],
['/bitcoin/security/','#start','Where should I start with security?','Choose your experience level. Begin with who can authorize a payment and how you would regain access if a device failed. Never type recovery words into this guide.','security beginner safe safety backup recovery secure'],
['/bitcoin/security/','#ownership','What is self-custody?','Self-custody means controlling the keys yourself. Compare recovery responsibilities as well as who can move the funds.','self-custody self custody ownership'],
['/compare-hardware-wallets.html','#guide-section-1','How should I compare hardware wallets?','Look at how you would set up the device, verify a payment and restore access. Compare the steps you can reliably carry out before comparing models.','devices models hardware wallet compare'],
['/compare-coldcard-trezor-bitbox.html','#guide-section-1','Which security updates apply to me?','Check the device and setup described in the guide. Use the linked manufacturer advisories for current information before acting. Never share your recovery words.','updates advisory firmware coldcard trezor bitbox'],
['/compare-collaborative-vs-multisig.html','#guide-section-3','What does multisig mean?','Multisignature setups require more than one signature to spend. Compare who keeps each key, which combinations can approve payments and what happens if one key is lost.','multisig signatures collaborative shared']
]
guides.push(
 ['/start-here.html','#record','What is Bitcoin?','Bitcoin is a form of digital money. Its payment history is shared across a network of computers, rather than kept by a single bank.','bitcoin basics currency money'],
 ['/start-here.html','#common-questions','What is a satoshi?','A satoshi is one hundred-millionth of a bitcoin. You can send a fraction of a bitcoin.','satoshi satoshis fraction whole units'],
 ['/bitcoin/security/','#self-custody','What if I lose my wallet?','Recovery depends on how you hold bitcoin. Review the backup and recovery steps before relying on a new setup. Keep recovery words private.','recover recovery backups lost'],
 ['/dca.html','#dca-data-note','Where does the price data come from?','The recurring purchase calculator uses illustrative prices. The note below its chart explains which months are included.','data price monthly illustrative'],
 ['/videos.html','#cat-economics','Where can I learn about money?','The Economics and Money collection explores money and economic ideas through video.','economics economy economic']
)
// Each entry names a destination, an optional section, a question, an answer and matching terms.
const home=['/','#hero-title','Where should I start?','Choose Get my free roadmap and answer five questions. You can also open See example to explore a sample plan first.','start started begin overwhelmed help first unsure']
const roadmap=['/dashboard/roadmap.html','','What is the Money Roadmap?','Answer a few questions to find a focus and a next step. You can explore an example from the homepage before starting your own.','roadmap plan priorities focus journey']
const account=['/my/','#box','How do I save my progress?','Open My Account and sign in using the email link. Use that same email on another device to return to your saved My PYMTW plan.','account register profile signup login email sign sync save progress devices passwordless password']
const budget=['/dashboard/budget.html','','How do I build a budget?','Open Budget. Add take-home income first, then list bills and regular spending. Use estimates to start and replace them with actual amounts as you go.','budget spending expenses income costs']
const goals=['/dashboard/goals.html','','Where do I track my goals?','Open Goals, choose what you want to work toward and enter a target. Return to update your progress when the amount changes.','goals target track targets 2027']
const check=['/tools/checkup/','#quiz','What does the Money Checkup do?','Answer one short question at a time. The result highlights what to look at first and links to a practical next step.','checkup assessment quiz priorities score']
const tools=['/tools/','#tool-topics','How do I find the right tool?','Pick a topic or type a few words into the tool directory. Try “paycheck”, “debt” or “rent” to narrow the list.','calculator tools directory search find']
const checkin=['/dashboard/payday.html','','How does the monthly check-in work?','Open Check-in to review the month and choose one thing to work on next. You can start with the quick check-in without building a full budget.','check monthly review checkin return']
const worth=['/dashboard/worth.html','','Where can I track net worth?','In Net Worth, record assets and debts for the same date. Save another snapshot later to compare changes. Bitcoin holdings are included in the balance sheet.','wealth worth balance sheet assets snapshot holdings']
const learn=['/dashboard/learn.html','','What are the five stages?','Keep, Earn, Grow, Multiply and Protect are learning stages. Use Learn to browse them. Overview shows your current focus and the next action in your plan.','learn learning path framework stages keep earn grow multiply protect']
const reminder=['/reminders/','','How do I set a monthly reminder?','Sign in to My Account and open Email reminders. Choose a day and save your preference. You can switch reminders off there too.','reminders notification opt unsubscribe']
const family=['/tools/family-binder/','#sample','Can I see a sample binder?','Use Look inside to turn the pages of a fictional household’s binder. The sample shows how someone could find contacts and records without seeing your own information.','family binder preview sample']
const contact=['/about.html','#contact','How can I contact Frank?','Use the contact form to describe what you need. For a group session, include the audience, timing and approximate group size. Leave out personal financial information.','contact frank message talk reach']
const archive=['/brief/archive/','','How can I find an earlier edition?','Open the Daily Brief archive and choose a date. Use the source links in each edition to read the original reporting.','brief archive news sources edition earlier']
const news=['/newsletter.html','','How do I get the newsletter?','Use the newsletter signup to receive new editions by email. The newsletter and My PYMTW sign-in are separate choices.','newsletter subscribe updates']
const consult=['/programs.html','#consultations','Where can I find one-on-one help?','Compare the sessions under Consultations. Open a session to review whom it serves, what it covers and the booking details.','consultations work coaching session private']
const paths=[
 ['bills','How can I see what’s due before payday?','Start with the money available today. Add the bills due before the next deposit and compare the two totals.','bills cover payday due'],
 ['emergency','Where do I track emergency savings?','Open Save for emergencies to set a first milestone. You can also try the emergency runway tool to see how long a sample balance would last.','emergency savings reserve rainy'],
 ['debt','How do I organize my debts?','Use Pay down debt to list balances and payments. Compare payoff scenarios in Money Tools before choosing the next step to track.','debt debts payoff loans'],
 ['grow','Where can I learn about investing?','Grow my money explains saving and investing, time horizons and risk. Start with the question of when you expect to use the money.','investing investments invest growth'],
 ['bitcoin','Where can I learn about Bitcoin?','Explore Bitcoin walks through the basics, trade-offs and ownership questions. You can follow the examples without buying any bitcoin.','btc cryptocurrency crypto']
].map(([p,...rest])=>['/dashboard/'+p+'.html','',...rest])
const directory={
 'paycheck-decoder':['Paycheck Decoder','How do I check my take-home pay?','Start with one pay period. Compare gross pay, taxes and deductions with the net pay on the same statement. Use the reconciliation result to locate differences.','paycheck wages stub payroll net gross'],
 'debt-payoff-planner':['Debt Payoff Planner','How can I compare payoff strategies?','Enter the same balances, rates and minimums for each comparison. Change one assumption at a time and compare the payoff dates and total interest.','debt payoff interest'],
 'emergency-fund-runway':['Emergency Fund Runway','What does runway mean?','Runway shows how long accessible savings could cover the expenses in your example. Change one monthly cost to see how the estimate moves.','runway emergencies cushion'],
 'subscription-leak-finder':['Subscription Leak Finder','How can I spot recurring costs?','Use the billing amount and frequency for each subscription. Compare their annual costs to see which ones are worth reviewing.','subscriptions recurring'],
 'rent-vs-buy':['Rent vs. Buy','How do I compare renting and buying?','Use the same time horizon for both options. Try a shorter and a longer stay to see how the upfront costs affect the comparison.','rent buying home'],
 'explain-my-401k':['Explain My 401(k)','What information will help me start?','Have the plan summary handy. Check how the employer describes matching contributions and when you gain ownership of them.','401k match vesting retirement'],
 'severance-runway':['Severance Runway','How can I model a gap between jobs?','Compare available cash and expected payments with monthly expenses. Try another scenario where the first paycheck arrives later.','severance job unemployment'],
 'credit-card-optimizer':['Credit Card Optimizer','What should I compare?','Use the same spending categories for each comparison. Check whether fees change the result.','credit cards rewards'],
 'fee-x-ray':['Fee X-Ray','How can I see the effect of fees?','Keep the starting balance and time period fixed. Change the fee and compare the two examples over the same number of years.','fees expense ratio'],
 'roth-vs-traditional':['Roth vs. Traditional','How do I read this comparison?','Check the tax assumptions for today and retirement. Change one assumption to see how sensitive the comparison is.','roth traditional'],
 'before-you-sign':['Before You Sign','What should I have ready?','Have the agreement nearby. Look for the amount due, payment timing, fees and any terms you want clarified.','contract terms agreement'],
 'money-timeline':['Money Timeline','Where should I begin?','Enter your starting numbers and choose a goal. Adjust one slider at a time to see how the estimated dates change.','timeline milestones'],
 'money-reset':['7-Day Money Reset','How do I start the reset?','Begin with the first day and complete one small task. Return for the next day when you’re ready.','reset week seven'],
 'money-personality':['Money Personality Quiz','How do I interpret my result?','Choose what you usually do. Your result describes a pattern, its strengths and possible blind spots. Pick one habit to experiment with.','personality habits quiz'],
 'bitcoin-200-week-moving-average':['Bitcoin price chart','What does the line show?','The moving average smooths price changes over 200 weeks. Compare the line with the price at the same point in time.','average chart 200'],
 'bitcoin-dca-backtester':['Bitcoin backtester','What is a backtest?','It applies a purchase schedule to past prices. Change the start date to see how much timing affects the example.','backtest backtester'],
 'bitcoin-retirement-drawdown':['Retirement drawdown','What is a drawdown scenario?','The example shows how withdrawals affect a balance over time. Compare different withdrawal amounts with the same market assumptions.','drawdown withdrawals'],
 'bitcoin-tax-lot-cleanup':['Tax lot cleanup','Where do I start reviewing lots?','Start with one transaction. Compare its date, quantity and recorded cost with the original record before reviewing the next one.','lots records tax']
}
const toolRows=Object.entries(directory).map(([slug,[name,...rest]])=>['/tools/'+slug+'/', '', ...rest,name])
const common=[home,roadmap,account,budget,goals,check,tools,checkin,worth,learn,reminder,family,contact,archive,news,consult,...paths,...toolRows]
const related={
 '/':[home,roadmap,account],
 '/tools/':[tools,check,roadmap],
 '/tools/checkup/':[check,roadmap,goals],
 '/my/':[account,roadmap,reminder],
 '/dashboard/':[roadmap,checkin,learn],
 '/dashboard/budget.html':[budget,goals,checkin],
 '/dashboard/goals.html':[goals,budget,checkin],
 '/dashboard/worth.html':[worth,goals,checkin],
 '/dashboard/learn.html':[learn,roadmap,checkin],
 '/dashboard/roadmap.html':[roadmap,learn,account],
 '/dashboard/membership.html':[account,goals,checkin],
 '/dashboard/payday.html':[checkin,reminder,goals],
 '/reminders/':[reminder,checkin,account],
 '/newsletter.html':[news,archive,account],
 '/about.html':[contact,consult,news],
 '/programs.html':[consult,contact,tools],
 '/legal.html':[['/my/','#privacy','Where can I read about stored information?','Open My Account and expand Privacy and stored information for the account details.','privacy data'],contact,account]
}
for(const row of paths)related[row[0]]=[row,goals,account]
for(const row of toolRows)related[row[0]]=[row,tools,goals]
if(page.startsWith('/brief/'))related[page]=[archive,news,tools]
if(page.startsWith('/business/')||page==='/corporate.html')related[page]=[['/business/job-transition/','','What does the job transition session cover?','The workshop uses a fictional example to explore bills, coverage dates and questions about an old workplace retirement plan.','workshop employer placement'],contact,consult]
if(page.startsWith('/tools/guides/')||page==='/tools/checklists/')related[page]=[['/tools/checklists/','','Where can I find a checklist?','Open Checklists and choose a situation. Use the questions to prepare for the next conversation or decision.','guide checklist'],tools,goals]
if(page.includes('-binder/')||page.includes('bitcoin-household-plan/')||page.startsWith('/library/')){
 const product=page.includes('bitcoin')?'/tools/bitcoin-household-plan/':'/tools/family-binder/'
 related[page]=[[product,'#sample','Can I look inside before buying?','Use the sample page controls to explore a completed fictional plan before deciding.','sample binder preview'],[product,'#restore','How do I restore a purchase?','Open the previous purchase section and follow the verification steps. Keep purchase codes out of this chat.','restore access purchased receipt'],[product,'#options','Where can I compare the options?','View the individual and bundle options on the product page and review what is included before checkout.','bundle price options']]
}
const guidePrompts={
 'lost-my-job':['What should I gather first?','Find your final pay information, benefits notice and a calendar of upcoming bills. The guide separates immediate questions from the ones you can revisit later.','job layoff work'],
 'first-home':['What costs should I compare?','Use the guide to separate cash needed at closing from ongoing housing costs. Mark any amount you still need to confirm.','home closing mortgage'],
 'old-401k':['How do I compare my options?','Gather the old plan statement and details of any new plan. Use the guide to compare costs, available investments and account rules.','rollover retirement 401k'],
 'true-cost-of-a-car':['What belongs in a car comparison?','Look beyond the monthly payment. Compare insurance, fuel, maintenance and financing over the same period.','car vehicle auto'],
 'true-cost-of-a-baby':['How can I organize the costs?','Separate one-time purchases from repeating expenses, then mark when childcare or a change in income might begin.','baby childcare'],
 'true-cost-of-owning-a-home':['How can I estimate ongoing costs?','List recurring expenses such as insurance and property taxes separately from occasional maintenance. Compare them over a full year.','home ownership expenses'],
 'true-cost-of-a-wedding':['How can I compare two wedding plans?','Keep the total budget fixed. Change the guest count and see which costs change with it.','wedding guest']
}
for(const [slug,entry] of Object.entries(guidePrompts)){
 const path='/tools/guides/'+slug+'/',row=[path,'',...entry]
 common.push(row)
 if(page.startsWith(path))related[page]=[row,related[page][0],budget]
}

const local=related[page]||guides.filter(row=>row[0]===page)
const privateView=/^\/(dashboard|my|library|reminders|tools)\//.test(page)
const isBitcoin=!!document.querySelector('[data-route]')&&!related[page]||page==='/bitcoin/'
const host=document.createElement('pymtw-ask')
const root=host.attachShadow({mode:'open'})
root.innerHTML=`<link rel="stylesheet" href="/assets/ask.css"><button id="open" aria-haspopup="dialog"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" aria-hidden="true"><path d="M3 2h14v12H9l-5 4v-4H3zM6 6h8M6 10h5"/></svg>Ask PYMTW</button>
<dialog aria-labelledby="title"><header><h2 id="title">Ask PYMTW</h2><button id="close" aria-label="Close guide">×</button></header><p>What would you like to understand?</p><div id="topics"></div><div role="status" id="reply"></div><form><input aria-label="Your question" maxlength="160" placeholder="Ask about this page…" required autocomplete="off"><button id="send">Ask</button></form><small>Answers from PYMTW guides. Questions stay on this device. Leave out private details and recovery words. Education only.</small></dialog>`
const q=s=>root.querySelector(s),panel=q('dialog'),reply=q('#reply'),input=q('input')
function show(item){
 input.value=''
 reply.textContent=item[3]
 const link=document.createElement('a')

 const [path,fragment]=item
 if(path===page&&!fragment)return
 const dest=/^\/(dashboard|my|library|reminders)\//.test(path)||['/tools/bitcoin-household-plan/','/tools/family-binder/'].includes(path)?shop:web
 link.href=path===page?fragment:dest+path+fragment
 link.textContent=path===page?'Show me on this page →':item[5]?'Open '+item[5]+' →':path==='/my/'?'Open My Account →':path.startsWith('/dashboard/')?'Open in My PYMTW →':path.startsWith('/tools/')?'Open the tool →':'Go to this page →'
 link.onclick=e=>{
  panel.close()
  if(path===page&&fragment==='#restore'){e.preventDefault();document.querySelector('[data-restore]')?.click()}
  if(path===page&&fragment==='#privacy')document.querySelector('#privacy').open=true
 }
 reply.append(link);reply.scrollIntoView({block:'nearest'})
}
const words=t=>t.toLowerCase().match(/[a-z0-9]+/g)?.filter(x=>x.length>2&&!['and','what','which','where','why','how','the','this','that','for','does','about','with','should','are','can','your','you','from','have'].includes(x))||[]
const sections=[]
if(!privateView&&!related[page])for(const h of document.querySelectorAll('main h2,main h3,section h2,section h3')){
 if(h.closest('footer,dialog,form,[hidden],.py-footer')||!h.getClientRects().length)continue
 const title=h.textContent.trim().replace(/\s+/g,' '),p=h.nextElementSibling
 if(!title||title.length>85||p?.tagName!=='P'||!p.innerText.trim()||p.innerText.length>420||p.querySelector('input,select,output'))continue
 if(!h.id)h.id='topic-'+sections.length
 sections.push([page,'#'+h.id,title,p.innerText.trim(),title])
}
const topics=[...local,...sections,...(isBitcoin?guides:common)]
const suggestions=[...new Set(topics)].slice(0,3)
for(const item of suggestions){
 const btn=document.createElement('button');btn.textContent=item[2];btn.onclick=()=>show(item);q('#topics').append(btn)
}
q('#open').onclick=()=>{panel.showModal();panel.scrollTop=0}
q('#close').onclick=()=>panel.close()
panel.onclick=e=>{const r=panel.getBoundingClientRect();if(e.target===panel&&(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom))panel.close()}
panel.addEventListener('close',()=>{input.value='';reply.replaceChildren()})
q('form').onsubmit=e=>{
 e.preventDefault()
 const text=input.value.toLowerCase().trim()
 const query=/^(what is|what’s|explain|define) bitcoin[?.!]*$/.test(text)?['bitcoin']:words(text.replace('log in','login').replace('sign in','login').replace('sign up','signup').replace('check-in','checkin')).filter(x=>x!=='bitcoin')
 input.value=''
 if(/seed|passphrase|secret|private key|recovery (phrase|words)|[a-z0-9]{30}/.test(text)||text.split(/\s+/).length>=12&&!/[?]/.test(text)){reply.textContent='Keep private details offline. Never enter a password, recovery phrase or private key here.';return}
 if(/should i (buy|sell|invest)|price (will|prediction)|how much should|recommend|buy now/.test(text)){reply.textContent='I can explain the guides, but I can’t tell you what to buy, sell or invest.';return}
 const rank=[...new Set([...topics,...guides,...common])].map(row=>{
  const tokens=words(row[4])
  const score=query.filter(word=>tokens.some(k=>k===word||k+'s'===word||word+'s'===k)).length
  return [row,score]
 }).sort((a,b)=>b[1]-a[1])
 if(rank[0]?.[1])show(rank[0][0])
 else reply.textContent='I couldn’t find a clear match. Try one of the suggested questions, or ask about a budget, a goal or Bitcoin.'
}
const style=q('link')
host.hidden=true
const sync=()=>{host.hidden=!!document.querySelector('.vid-modal.open,dialog[open],.pymenu[aria-expanded=true]')}
document.addEventListener('focusin',event=>{
 if(event.target.matches('textarea,input,select,[contenteditable=true]')&&innerWidth<700)host.hidden=true
})
document.addEventListener('focusout',event=>{
 if(event.target.matches('textarea,input,select,[contenteditable=true]')&&innerWidth<700)setTimeout(sync,0)
})
const observer=new MutationObserver(sync)
for(const el of document.querySelectorAll('.vid-modal,dialog,.pymenu'))observer.observe(el,{attributes:true,attributeFilter:['class','open','aria-expanded']})
style.onload=sync
document.body.append(host)
if(style.sheet)sync()
})()
