// Local topic guide. Never read input fields outside this dialog or send a question.
(()=>{
if(document.querySelector('pymtw-ask')||window.top!==window.self)return
const page=location.pathname.replace(/index[.]html$/,'')
const web='https://pymtw.com',shop='https://app.pymtw.com'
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
['/dca.html','#results-section','Are these actual returns?','This calculator uses Blockchain.com monthly average prices. The result shows how the example plays out and cannot predict future returns.','returns historical prices actual example results'],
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
 ['/dca.html','#dca-data-note','Where does the price data come from?','The recurring purchase calculator uses monthly averages of Blockchain.com daily USD prices. The note below its chart explains which months are included.','data price monthly illustrative'],
 ['/videos.html','#cat-economics','Where can I learn about money?','The Economics and Money collection explores money and economic ideas through video.','economics economy economic']
)
// Each entry names a destination, an optional section, a question, an answer and matching terms.
const home=['/','#hero-title','Where should I start?','Choose Build my free dashboard and answer five questions. You can also open See example to explore a sample plan first.','start started begin overwhelmed help first unsure']
const roadmap=['/dashboard/roadmap.html','','What is the Money Roadmap?','Answer a few questions to find a focus and a next step. You can explore an example from the homepage before starting your own.','roadmap plan priorities focus journey']
const account=['/my/','#box','How do I save my progress?','Open My Account and sign in using the email link. Use that same email on another device to return to your saved plan in My Dashboard.','account register profile signup login email sign sync save progress devices passwordless password']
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
const news=['/newsletter.html','','How do I get the newsletter?','Use the newsletter signup to receive new editions by email. The newsletter and dashboard sign-in are separate choices.','newsletter subscribe updates']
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
root.innerHTML=`<link rel="stylesheet" href="/assets/ask.css?v=22c75318ccb8"><button type="button" id="open" aria-haspopup="dialog"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" aria-hidden="true"><path d="M3 2h14v12H9l-5 4v-4H3zM6 6h8M6 10h5"/></svg>Ask PYMTW</button>
<dialog aria-labelledby="title"><header><h2 id="title">Ask PYMTW</h2><button id="close" aria-label="Close guide">×</button></header><div id="guide-body"><p>What would you like to understand?</p><div id="topics"></div><div role="status" id="reply"></div><form><input aria-label="Your question" maxlength="160" placeholder="Ask about this page…" required autocomplete="off"><button id="send">Ask</button></form><small>Answers from PYMTW guides. Questions stay on this device. Leave out private details and recovery words. Education only.</small></div></dialog>`
const q=s=>root.querySelector(s),panel=q('dialog'),reply=q('#reply'),input=q('input')
function show(item){
 input.value=''
 reply.textContent=item[3]
 const link=document.createElement('a')

 const [path,fragment]=item
 if(path===page&&!fragment)return
 const dest=/^\/(dashboard|my|library|reminders)\//.test(path)||['/tools/bitcoin-household-plan/','/tools/family-binder/'].includes(path)?shop:web
 link.href=path===page?fragment:(/^\/(dashboard|my|reminders)\//.test(path)?'https://app.pymtw.com':dest)+path+fragment
 link.textContent=path===page?'Show me on this page →':item[5]?'Open '+item[5]+' →':path==='/my/'?'Open My Account →':path.startsWith('/dashboard/')?'Open in My Dashboard →':path.startsWith('/tools/')?'Open the tool →':'Go to this page →'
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
// A software keyboard can reduce the visual viewport without resizing the page.
const view=window.visualViewport
const guideBody=q('#guide-body')
function sizeGuide(){
 if(!view||view.scale>1.01){
  panel.style.removeProperty('--visible')
  panel.style.removeProperty('--lift')
  return
 }
 panel.style.setProperty('--visible',Math.floor(view.height)+'px')
 panel.style.setProperty('--lift',Math.max(0,innerHeight-view.height-view.offsetTop)+'px')
 if(root.activeElement===input){
  const field=input.getBoundingClientRect(),area=guideBody.getBoundingClientRect()
  if(field.bottom>area.bottom-8)guideBody.scrollTop+=field.bottom-area.bottom+8
  else if(field.top<area.top+8)guideBody.scrollTop+=field.top-area.top-8
 }
}
q('#open').onclick=event=>{
 if(event.isTrusted)event.currentTarget.focus({preventScroll:true})
 panel.showModal()
 guideBody.scrollTop=0
 sizeGuide()
 view?.addEventListener('resize',sizeGuide)
 view?.addEventListener('scroll',sizeGuide)
}
panel.addEventListener('close',()=>{
 view?.removeEventListener('resize',sizeGuide)
 view?.removeEventListener('scroll',sizeGuide)
})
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
const api='https://app.pymtw.com/api/ask'
const liveAI=[web,'https://www.pymtw.com',shop].includes(location.origin)
const localOnly=page.startsWith('/library/')||['/tools/bitcoin-tax-lot-cleanup/','/tools/paycheck-decoder/','/tools/explain-my-401k/'].includes(page)
if(liveAI&&!localOnly){
 const send=q('#send'),form=q('form')
 const toggle=document.createElement('button'),note=q('small')
 toggle.type='button';toggle.id='engine';toggle.setAttribute('aria-pressed','false')
 guideBody.prepend(toggle)
 let connected=false,enabled=false,preference=false,controller=null,version=0
 function render(){
  enabled=connected&&preference&&!privateMode
  toggle.hidden=privateMode
  mine.classList.toggle('reviewing',privateMode)
  if(privateMode){
   note.textContent='Private review uses saved entries only. End the review to return to general questions.'
   send.textContent='Ask';return
  }
  toggle.disabled=!connected
  toggle.setAttribute('aria-pressed',String(enabled))
  toggle.textContent=enabled?'AI on · Switch to local':connected?'Local guides · Turn on AI':'Local guides · AI unavailable'
  note.textContent=enabled?'AI may send your question, page and recent topic to Cloudflare with guide excerpts. Omit amounts, names and secrets. Verify answers. ':'Local guides keep questions here. Turning on AI allows questions, page and topic to go to Cloudflare. '
  const policy=document.createElement('a');policy.textContent='Privacy';policy.href='https://pymtw.com/legal.html#ask';policy.target='_blank';policy.rel='noopener';note.append(policy)
  send.textContent=enabled?'Ask AI':'Ask'
 }
 function stop(){
  version++;controller?.abort();controller=null
  send.disabled=false;form.removeAttribute('aria-busy')
 }
 async function refresh(){
  try{
   const r=await fetch(api+'/status',{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'})
   connected=r.ok&&(await r.json()).connected===true
  }catch{connected=false}
  render()
 }
 toggle.onclick=()=>{stop();reply.replaceChildren();preference=!preference;clearThread();input.value='';render()}
 panel.addEventListener('close',()=>{stop();preference=false;render()})
 panel.addEventListener('click',e=>{if(e.target.closest('#topics'))stop()},true)
 q('#open').addEventListener('click',refresh)
 function post(data,signal){
  return fetch(api,{method:'POST',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal,headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
 }
// Task guidance uses static copy and the page path only. Remember a topic, never a question.
const tasks={
 methods:[['/tools/debt-payoff-planner/',''],'Open Debt Payoff Planner','Use the same balances, interest rates, minimum payments and extra monthly payment for both methods. Compare the payoff dates and total interest. Only the order of the debts should change.','With $75 extra a month, compare snowball and avalanche at $75 each. Changing one to $125 would also test the effect of paying more.'],
 verification:[['/tools/paycheck-decoder/',''],'Open Paycheck Decoder','No. Paycheck Decoder checks the arithmetic of the amounts you enter. A match alone can’t confirm your hours, pay rate or tax liability. Compare the hours and rate on your pay stub with your records, then ask payroll about any difference.','If you worked 40 hours but the stub lists 38, the totals can still match. Check which dates the stub covers before you ask payroll about the two hours.'],
 start:[roadmap,'Build my free dashboard','Choose Build my free dashboard. The Roadmap helps you choose one priority and a first action. If you already know what you need, go straight to that topic on the homepage.','If you want to cover bills before payday, choose Cover my bills. If you’re torn between bills and saving, try the Roadmap first.'],
 room:[budget,'Open Budget','Choose Review my month. Compare your take-home pay with all planned spending, including bills still due. A positive difference is potential room to save. Check the timing of your next bills before counting it as available.','With $3,000 coming in and $2,500 planned, the difference is $500. If a $200 bill was missing from your list, adding it leaves $300.'],
 compare:[roadmap,'Open my roadmap','Use the Roadmap when you want one priority and a first action. Use the Money Checkup when you want a shortlist of possible blind spots. You can start with either. If you’re unsure, choose Build my free dashboard.','If both bills and savings are on your mind, use the Roadmap to choose one to work on first. The Checkup is useful when you want to review both.'],
 budget:[budget,'Open Budget','Start with estimates for one month. Enter your take-home pay and the bills you know. Add one row for spending you’re unsure about, like groceries. Choose Review my month, then replace the estimate when you have a real number.','If you take home $2,400 and estimate $350 for groceries, enter those as separate rows. If groceries come to $375, replace $350 with $375. Adding another $375 would count them twice.'],
 balance:[budget,'Open Budget','Opening balance is optional. It’s what was available before the first payday of the budget month. If you don’t know, leave it blank. Don’t include that first paycheck in both the opening balance and a payday row.','If you had $120 before a $900 deposit, enter $120 as the opening balance and $900 on its payday row.'],
 progress:[goals,'Open Goals','Open the existing goal and enter the total so far, including earlier progress. To change the finish line, expand Edit target. Choose Save progress.','If you already had $200 toward a goal and added $50, enter $250 as your progress. Your target stays the same.'],
 worth:[worth,'Open Net Worth','Net worth is total assets minus total debts. Bitcoin is included in assets. Its share uses total assets before debts, so subtracting debt changes net worth but doesn’t change that percentage.','With $10,000 in assets including $1,000 of Bitcoin and $3,000 in debt, net worth is $7,000. Bitcoin accounts for 10% of assets.'],
 history:[worth,'Open Net Worth','Save snapshots on two different dates to start the trend. In Wealth over time, hover on desktop or tap a point on your phone. Use the arrows to move between dates.','Save one snapshot for January and another for February. Select each date to compare assets and debts separately.'],
 monthly:[['/dashboard/','#quick'],'Start a quick check-in','You can skip the detailed budget. In Overview, open Quick monthly check-in. Enter take-home pay and new savings for the month. Say whether you borrowed or used savings to cover expenses, then choose Save & see my insight.','If you took home $2,500 and set aside $100 this month, use those figures. The second field is new savings for that month, not your account balance.'],
 reminder:[reminder,'Manage reminders','Sign in and open Email reminders. Choose the 15th, 25th or last day of the month, then save. Other dates aren’t available. If you already checked in that month, the reminder is skipped. You can turn it off on the same screen.','If you choose the 25th and finish your check-in on the 20th, that month’s reminder is skipped.'],
 pay:[toolRows.find(r=>r[0].includes('paycheck-decoder')),'Open Paycheck Decoder','Gross pay is pay before deductions. Net pay is what’s left after taxes, benefits and other deductions, plus any cash additions outside gross. Use one pay period and compare the calculated net amount with the pay stub.','With $2,000 gross, $300 in taxes and $100 in other deductions, net pay is $1,600 before any cash additions.'],
 subscriptions:[toolRows.find(r=>r[0].includes('subscription-leak')),'Open Subscription Leak Finder','Use Subscription Leak Finder to spot repeated bank or card charges. Review the matches to distinguish subscriptions from regular bills. Compare the annual costs before deciding what to keep.','A $12 monthly subscription adds up to $144 a year. Check whether another service already covers the same need.'],
 runway:[toolRows.find(r=>r[0].includes('emergency-fund-runway')),'Open Emergency Fund Runway','Runway estimates how many months your available savings cover. Divide savings by monthly expenses. To see how higher costs affect the result, change only the monthly expense amount.','With $3,000 in savings and $1,000 in monthly expenses, runway is three months. At $1,500 a month, it falls to two.'],
 account:[account,'Open My Account','Open My Account and request a sign-in link. Use the same email on each device and open the link on the device you want to use. There’s no account password. Check that your plan has synced before switching devices.','If you used a work email on your laptop, using a personal email on your phone will open a different account.'],
 restore:[['','#restore'],'Restore access','Choose Restore access. Enter your access code only in that form. If you lost the code, contact PYMTW with your Stripe receipt before buying again. Restoring a purchase won’t recover draft answers.','On a new device, restore access first. If you saved an editable draft, use that file to recover your entries.'],
 sample:[['','#sample'],'Look inside','Choose Look inside and use the page controls to browse a fictional household’s completed sample before paying. The sample uses example information.','Try finding the person to call first in the sample. Then consider whether someone helping your household would know where to look.'],
 payment:[['/start-here.html','#payment'],'Follow a payment','The wallet signs a payment. Computers on the network check that signature and whether the bitcoin being spent is still available. Once the payment is confirmed, another payment trying to spend the same funds fails that check.','Maya sends bitcoin to her brother. Once confirmed, Maya can’t reuse those same funds to pay a shop. Her brother can still spend what he received.'],
 recovery:[['/start-here.html','#keys'],'Review wallet access','Losing a phone doesn’t tell you whether access is lost. First identify who controls the keys. For a hosted account, use the provider’s official recovery process. For a wallet you control, access may depend on a backup or another recovery method you already set up. Never share recovery words here.','An exchange login and a self-managed wallet can be on the same phone. Recovering the exchange login does not restore a separate wallet.'],
 returns:[['/dca.html','#dca-data-note'],'Read the data note','No. This calculator uses monthly averages of Blockchain.com daily USD prices. Its results are neither verified historical returns nor a forecast. Change one input at a time to see how the example works.','Compare $50 and $100 monthly contributions with the same dates. The difference illustrates the effect of the contribution amount. It cannot tell you what Bitcoin will be worth.'],
 archive:[archive,'Browse the archive','Open the Daily Brief archive and choose the date you want. Follow the source link in a story to read the original reporting.','To revisit a headline you saw last week, select that day’s edition in the archive and look for the original article link.']
}
function resolveTask(prompt,previous){
 const t=prompt.toLowerCase().replace(/[’]/g,"'").replace(/check[- ]up/g,'checkup')
 if(/\b(example|illustrate|show me how|walk me through|give me numbers|what would that look like)\b/.test(t)&&previous&&!/\b(budget|bitcoin|goal|paycheck|binder|account|reminder)\b/.test(t))return previous
 if(page==='/tools/debt-payoff-planner/'&&/keep.*same|fair comparison|compare.*(method|strateg|fair)|same.*extra/.test(t))return 'methods'
 if(page===worth[0]&&/chart|trend|snapshots|previous|compare dates|values|over time|graph/.test(t))return 'history'
 if(page==='/'&&/minutes?|where (do|should) i (begin|start)|what can i (do|learn) here/.test(t)&&!/bitcoin|checkup|video/.test(t))return 'start'
 if(page==='/tools/paycheck-decoder/'&&/prove|verify|paid (me )?(correctly|right)|underpaid|payroll accuracy|pay rate|tax (liability|i owe)/.test(t))return 'verification'
 if(page===budget[0]&&/room to save|left (over|to save)|can i save this month|available to save/.test(t))return 'room'
 if(/road ?map/.test(t)&&/checkup|difference|versus/.test(t)||/checkup/.test(t)&&/\bplan\b/.test(t))return 'compare'
 if(/remind|monthly email/.test(t))return 'reminder'
 if(/\b(subscription|subscriptions|recurring (costs?|charges?|fees?)|repeat charges?)\b/.test(t))return 'subscriptions'
 if(/check[ -]?in|monthly review/.test(t)&&!t.includes('payday'))return 'monthly'
 if(/\b(log ?in|sign ?in|sync|another device|across devices|different device)\b/.test(t)&&!t.includes('purchase'))return 'account'
 if(/(double.spend|spend.*twice|payment.*check|payment work|verif.*transaction)/.test(t)&&(isBitcoin||/btc|bitcoin/.test(t)))return 'payment'
 if(/lost|los(e|ing)|stolen|broke|missing|dies|recover/.test(t)&&/phone|device|wallet/.test(t)&&(isBitcoin||/bitcoin|btc|wallet/.test(t)))return 'recovery'
 if(page.includes('binder/')||page.endsWith('bitcoin-household-plan/')){
  if(/paid|purchased|restore|buy again|access code|purchase code/.test(t))return 'restore'
  if(/preview|sample|look inside|before paying|try .*first/.test(t))return 'sample'
 }
 if(/opening balance|starting balance/.test(t))return 'balance'
 if(/\b(net worth|bitcoin share|btc share)\b/.test(t))return 'worth'
 if(/gross|net pay|take.home pay.*differ|reconcile.*pay/.test(t))return 'pay'
 if(/\b(update|change|log|edit)\b.*(goal|target|progress)/.test(t))return 'progress'
 if(/\b(budget|budgeting)\b/.test(t)&&/start|estimate|spend|track|first|build|begin/.test(t))return 'budget'
 if(page===budget[0]&&/start|estimate|track every|groceries|what i spend|begin/.test(t))return 'budget'
 if(page===goals[0]&&/deposit|put in|what do i enter|already saved|total so far|update|target|progress/.test(t))return 'progress'
 if(page===worth[0]){
  if(/percentage|assets?|debt|btc|bitcoin/.test(t))return 'worth'
 }
 if(page==='/my/'&&/login|password|email|device/.test(t))return 'account'
 if(page==='/tools/paycheck-decoder/'&&/deduct|match|reconcil/.test(t))return 'pay'
 if(page==='/tools/emergency-fund-runway/'&&/runway|months|result|tool work|monthly cost|last/.test(t))return 'runway'
 if(page==='/dca.html'&&/return|price|predict|forecast|real|historical|make money/.test(t))return 'returns'
 if(page.startsWith('/brief/')&&/yesterday|previous|archive|earlier|older|last week/.test(t))return 'archive'
 return null
}
let previous=null
function explain(name,example=false){
 const [row,label,main,sample]=tasks[name]
 remember({task:name,label:names[name]})
 const path=row[0]||page
 show([path,row[1],label,example?sample:main])
 const link=q('#reply a')
 if(link)link.textContent=label+' →'
 const badge=document.createElement('small')
 badge.textContent=example?'Example · Fictional figures':'PYMTW guide · Local answer'
 reply.prepend(badge)
 const more=document.createElement('button')
 more.id='example';more.textContent=example?'Back to explanation':'Show me an example'
 more.onclick=()=>explain(name,!example)
 reply.append(more)
 reply.scrollIntoView({block:'nearest'})
}

// Only references to site-authored topics survive a turn. No questions, account values or model output.
Object.assign(tasks,{
 learnOrder:[learn,'Open Learn','You can start at any stage. Keep, Earn, Grow, Multiply and Protect are a suggested order. In Learn, choose the stage closest to your situation. Overview shows your current focus.','If you want to plan for a gap before payday, start with Keep. You can still explore Earn without completing Keep.'],
 checkResult:[check,'Open Money Checkup','The Checkup gives you a short list of blind spots in priority order. Start with the first one that applies to you, follow its tool link and choose one action to try. There’s no numerical score.','If the first issue is a missed bill, check which payments fall before your next paycheck. Then review those dates in Budget.'],
 gap:[budget,'Open Budget','Compare the first shortfall with the next payday. If the month ends positive, test a later bill date in Budget and confirm any actual date change with the biller. If the month ends negative, moving a date won’t close the gap. Check for missing income or duplicate expenses first.','If a $120 bill comes before payday and only $80 is available, test how the plan changes if that bill falls after payday. The test doesn’t change the actual due date.'],
 binderInfo:[['','#sample'],'Look inside','The free sample shows a fictional household’s contacts and records. It lets you explore how someone would find information. Your own finished plan requires purchase. Viewing the sample doesn’t give anyone access to your personal information.','Look for the first person to call in the sample. Your own household would choose its own contacts in the paid plan.'],
 irregular:[budget,'Open Budget','Put a bill in the month it’s due, with its full amount and due date. For future bills, divide the cost by the months left to plan how much to set aside. Avoid counting both the money set aside and the bill as new spending.','A $240 bill due in four months works out to $60 per month. In the due month check you have the full $240 before the bill arrives.'],
 payoff:[tasks.methods[0],'Open Debt Payoff Planner','The planner applies payments month by month until all balances reach zero. The estimate assumes rates and payments stay constant. Try changing just the extra payment and compare the debt-free dates.','Compare $25 extra with $50 extra using the same balances, rates and minimum payments. Check the date and total interest in both runs.'],
 fraction:[['/start-here.html',''],'Open Bitcoin for beginners','You can hold a fraction of a bitcoin. One bitcoin contains 100 million satoshis. One satoshi is 0.00000001 BTC. A service may set its own minimum.','0.01 BTC is one hundredth of a bitcoin, or one million satoshis.'],
 session:[['/business/job-transition/',''],'See the workshop agenda','This is a live group workshop. Participants use a fictional example to work through upcoming bills, health coverage dates and questions about a former employer’s retirement plan. Personal balances stay private.','A participant might compare the last day of workplace coverage with the first day of a new plan and flag a gap to ask about.'],
 format:[['/business/job-transition/',''],'See the workshop format','The online workshop is for a group of up to 50, with 45 minutes of instruction and 15 minutes for questions. You can try the tools privately without sharing your screen or balances.','The group can follow Frank’s fictional example while you try the same steps privately.'],
 debtGoal:[goals,'Open Goals','For a debt goal, track how much the balance has fallen in 2027. Your payment can be larger than the reduction because part may cover interest or fees.','If the balance falls from $1,000 to $930 after a $90 payment, the progress toward payoff is $70.'],
 column:[tasks.pay[0],'Open Paycheck Decoder','Use the column for this pay period. Year to date combines several periods. Replace each imported year-to-date amount with its current-period figure, then compare net pay again.','If tax is $90 this period and $450 year to date, use $90 for this paycheck.'],
 timing:[budget,'Open Budget','A positive monthly total can hide a gap before payday. Add the opening balance and dates for each income and expense. Choose Review my month and find the first shortfall. Check which bills fall before the next deposit.','You start with $80. A $120 bill on the 4th leaves a $40 gap until payday on the 6th, even if you end the month ahead.'],
 pace:[goals,'Open Goals','Subtract the progress already recorded from the target. For a cash goal, divide what remains by the months left. Use Try another monthly amount to explore a different pace without recording a deposit.','A $1,000 target with $400 saved leaves $600. With six months left, that’s $100 per month. Trying $80 would leave $120 still to go at the end.'],
 same:[worth,'Open Net Worth','Each date holds one snapshot. Saving again for the same date updates that entry. To see change over time, keep the earlier snapshot and record another on a different date.','Correcting January 1 changes that point. Adding February 1 gives you two dates to compare.'],
 units:[worth,'Open Net Worth','Compare Bitcoin owned across dates separately from its dollar value. Price changes can move the dollar total without changing the number of bitcoin you hold. For your share of assets, compare the bitcoin value with all assets on that date.','At a hypothetical price of $50,000, 0.02 BTC is worth $1,000. At $60,000 it is worth $1,200. Both snapshots still show 0.02 BTC.'],
 order:[tasks.methods[0],'Open Debt Payoff Planner','Avalanche puts extra payments toward the highest interest rate first. Snowball starts with the smallest balance. Both include the minimum payments on the other debts. Compare total interest and the debt-free date.','For $400 at 9% and $2,000 at 18%, snowball starts with $400. Avalanche starts with the 18% debt.'],
 basics:[tasks.runway[0],'Open Emergency Fund Runway','For a basic runway estimate, include housing, groceries, utilities, insurance, transportation and minimum debt payments. Set aside optional spending for this comparison. Then try your usual monthly spending to see the difference.','If essential expenses are $1,500 and usual spending is $2,000, $6,000 covers four months of essentials or three months at usual spending.'],
 importPay:[tasks.pay[0],'Open Paycheck Decoder','Compare the imported amounts with the original pay stub. Use the current pay period, not the year-to-date column. Correct any misread amounts before checking your net pay.','If the stub shows $120 for this period and $720 year to date, enter $120. Using $720 would mix several pay periods.'],
 stub:[tasks.pay[0],'Open Paycheck Decoder','Paycheck Decoder reads photos and PDFs in your browser tab. Ask PYMTW cannot see the file. Keep the pay stub and its contents out of chat.','You can ask what a deduction means using just its label. Leave out your employer, name and amounts.'],
 missed:[tasks.subscriptions[0],'Open Subscription Leak Finder','A charge needs to repeat in the imported history. A single month may miss monthly renewals. Check several months of transactions and review annual charges separately.','A charge in March and next March appears only once in a six-month file. Check the prior year for a match.'],
 choosePath:[['/bitcoin/',''],'Explore Bitcoin','Choose Understand to learn how Bitcoin works. Evaluate covers risks and trade-offs. Protect helps you think through access and recovery if you already own bitcoin.','To understand why a payment can’t be spent twice, choose Understand. For what happens if a phone goes missing, choose Protect.']
})
const names={learnOrder:'Learning sequence',checkResult:'Checkup results',gap:'Testing a bill date',binderInfo:'Sample and paid plan',irregular:'Occasional bills',payoff:'Debt-free date',fraction:'Bitcoin fractions',session:'Job transition workshop',format:'Workshop format',debtGoal:'Debt goal progress',column:'Pay period',timing:'Cash between paydays',pace:'Goal pace',same:'Snapshot dates',units:'Bitcoin balance',order:'Snowball and avalanche',basics:'Essential expenses',importPay:'Pay stub corrections',stub:'Pay stub privacy',missed:'Missing subscriptions',choosePath:'Bitcoin paths',methods:'Payoff comparison',verification:'Payroll accuracy',start:'Getting started',room:'Room to save',compare:'Roadmap and Checkup',budget:'Monthly budget',balance:'Opening balance',progress:'Goal progress',worth:'Net worth',history:'Net worth chart',monthly:'Monthly check-in',reminder:'Reminders',pay:'Take-home pay',subscriptions:'Subscriptions',runway:'Emergency runway',account:'Account access',restore:'Purchase access',sample:'Binder sample',payment:'Bitcoin payments',recovery:'Wallet recovery',returns:'Illustrative returns',archive:'Daily Brief archive'}
const chain={irregular:"timing",payoff:"methods",session:"format",column:"pay",debtGoal:"pace",budget:'room',balance:'timing',room:'timing',timing:'gap',progress:'pace',pace:'progress',history:'same',same:'history',worth:'history',units:'history',monthly:'reminder',reminder:'monthly',pay:'importPay',importPay:'verification',stub:'importPay',verification:'pay',methods:'order',order:'methods',subscriptions:'missed',missed:'subscriptions',basics:'runway',runway:'basics',start:'compare',compare:'start',choosePath:'payment'}
const trail=[]
const strip=document.createElement('div')
strip.id='thread'
const topic=document.createElement('span'),back=document.createElement('button'),reset=document.createElement('button')
back.textContent='Back';reset.textContent='Start over'
strip.append(topic,back,reset);reply.before(strip)
function paint(){
 topic.textContent=trail.at(-1)?.label||''
 strip.hidden=!trail.length
 back.hidden=trail.length<2
 input.placeholder=trail.length?'Ask a follow-up…':'Ask about this page…'
}
function remember(entry){
 if(trail.at(-1)?.label===entry.label)trail.pop()
 trail.push(entry)
 if(trail.length>4)trail.shift()
 previous=entry.task||null
 paint()
}
function clearThread(){
 stop();trail.length=0;previous=null;paint()
}
function reopen(entry){
 if(entry.task)return explain(entry.task)
 show(entry.row);remember(entry)
}
back.onclick=()=>{stop();trail.pop();const entry=trail.pop();if(entry)reopen(entry)}
reset.onclick=()=>{clearThread();reply.replaceChildren();input.value='';input.focus()}
panel.addEventListener('close',clearThread)
panel.addEventListener('click',e=>{if(e.target.closest('#again,#engine'))clearThread()},true)
q('#topics').addEventListener('click',e=>{
 const item=suggestions[[...q('#topics').children].indexOf(e.target.closest('button'))]
 if(item)remember({label:item[2],row:item,task:resolveTask(item[2],null)})
})
paint()
let help=null
q('#open').addEventListener('click',()=>{
 if(!help&&location.origin!==shop&&!localOnly)help=fetch('/assets/ask-guides.json',{credentials:'omit',referrerPolicy:'no-referrer'}).then(r=>r.json()).then(db=>db[page]||[]).catch(()=>[])
})
const clean=s=>s.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim()
const keys=s=>new Set(words(clean(s)).filter(w=>!['will','there','need','here','just','get','help','use','some','all','has','was','our','page','would','could','want','make'].includes(w)).map(w=>w.replace(/s$/,'')))
function excerpt(text,rows){
 const query=keys(text)
 let match=null,best=0
 for(const [h,body] of rows){
  const title=keys(h)
  const hits=[...query].filter(w=>title.has(w)).length
  if(clean(h)===clean(text))return [page,'',h,body]
  if(hits<2||hits/query.size<.65||hits/title.size<.55)continue
  const score=hits/(query.size+title.size)
  if(score>best){best=score;match=[page,'',h,body]}
 }
 return match
}
function deeper(t,last){
 const path=page
 if(path===learn[0]&&/in order|where.*begin|which stage|skip.*stage|complete.*first/.test(t))return 'learnOrder'
 if(path===check[0]&&/result|after.*quiz|score|blind spot/.test(t))return 'checkResult'
 const follow=/^(and |but |then |so |what if |what about |why |how |can i |does |is |do i )/.test(t)
 const on=(key)=>path===tasks[key][0][0]||follow&&last&&tasks[last][0][0]===tasks[key][0][0]
 if((path.endsWith('/family-binder/')||path.endsWith('/bitcoin-household-plan/'))&&/without paying|without buying|free sample|what.*(information|find inside|included)|what.*paid plan/.test(t))return 'binderInfo'
 if(on('budget')&&/later bill date|move.*(date|bill)|change.*due date|fix.*shortfall/.test(t))return 'gap'
 if(on('budget')&&/irregular|annual bill|once a year|occasional bill|quarterly/.test(t))return 'irregular'
 if(on('progress')&&/debt|paid off|loan payment/.test(t))return 'debtGoal'
 if(on('methods')&&/debt free date|payoff date|payoff time|when.*paid off/.test(t)||last==='payoff'&&/change|affect/.test(t))return 'payoff'
 if(isBitcoin||path==='/start-here.html'){
  if(/whole bitcoin|fraction|satoshi|smallest unit|part of a bitcoin/.test(t)||last==='fraction'&&/small|tiny|minimum/.test(t))return 'fraction'
 }
 if(path.startsWith('/business/')){
  if(/group|alone|individual|duration|how (many|long)|participants|format|length|share my/.test(t))return 'format'
  if(/job|session|leaving|transition|workshop/.test(t))return 'session'
 }
 if(on('pay')&&/column|year to date|ytd/.test(t))return 'column'
 if(on('budget')&&/shortfall|before (my |the next |my next )?(payday|paycheck|deposit)|between pay|cash flow|run out|timing gap|go negative/.test(t)&&!t.includes('opening balance'))return 'timing'
 if(on('progress')&&/pace|behind|per month|monthly amount|months left|on track/.test(t))return 'pace'
 if(on('worth')&&/same (day|date)|twice|overwrite|replace.*snapshot/.test(t))return 'same'
 if(on('worth')&&/price (change|moves|goes)|btc count|coin count|more bitcoin|amount of bitcoin|unchanged|same (btc|amount)/.test(t))return 'units'
 if(on('methods')&&/snowball|avalanche|which (debt|one).*first|difference between/.test(t)&&!/(compare|keep.*same)/.test(t))return 'order'
 if(on('runway')&&/essential|which expenses|what (counts|expenses)|include.*(rent|debt|bills)/.test(t))return 'basics'
 if(on('pay')&&/leave my|upload|privacy|private|sent to|stored|see my (file|stub|pay stub)/.test(t))return 'stub'
 if(on('pay')&&/wrong (column|amount)|year to date|ytd|correct.*(import|amount)|misread|read.*wrong|fix.*(line|amount)/.test(t))return 'importPay'
 if(on('subscriptions')&&/miss|didnt|catch|not (show|find)|annual/.test(t))return 'missed'
 if(path==='/bitcoin/'&&/evaluate|which path|where.*begin|where.*start/.test(t))return 'choosePath'
 if(last&&/^(what(s| is| do i do| should i do| comes)? next|then what|now what|and then|next step|how do i check that)$/.test(t))return trail.some(r=>r.task===chain[last])?null:chain[last]
 if(last&&/^(say that again|repeat that|go back to the explanation|what was that again)$/.test(t))return last
}

// Private summaries are read on demand, never put into the topic trail or a request.
const dashboard=page.startsWith('/dashboard/')
const scopes={budget:'Budget',goals:'Goals',worth:'Net worth'}
const goalLabels={fund:'Emergency fund',home:'Home down payment',savings:'Savings',debt:'Debt payoff',retire:'Retirement',btc:'Bitcoin'}
let privateMode=false,scope='',picked='',pending=''
const mine=document.createElement('button')
mine.type='button';mine.id='mine';mine.textContent='Review my saved numbers'
if(dashboard)toggle.after(mine)
function buttons(title,options){
 reply.replaceChildren()
 const copy=document.createElement('div');copy.textContent=title;reply.append(copy)
 const group=document.createElement('div');group.className='options'
 for(const [label,go] of options){
  const b=document.createElement('button');b.type='button';b.textContent=label
  b.onclick=()=>{stop();input.value='';go()}
  group.append(b)
 }
 reply.append(group)
 reply.scrollIntoView({block:'nearest'})
}
function leavePrivate(){
 privateMode=false;scope='';picked='';pending=''
 mine.textContent='Review my saved numbers'
 render()
}
function resetGuide(){
 clearThread();leavePrivate();reply.replaceChildren();input.value=''
}
function personalMenu(){
 clearThread();leavePrivate()
 buttons('Which saved figures would you like to review?',Object.entries(scopes).map(([k,label])=>[label,()=>consent(k)]).concat([['Cancel',resetGuide]]))
}
mine.onclick=()=>{input.value='';privateMode?resetGuide():personalMenu()}
panel.addEventListener('close',leavePrivate)
panel.addEventListener('click',e=>{if(e.target.closest('#again,#engine,#topics'))leavePrivate()},true)
for(const name of ['pymtw:sync','pagehide','hashchange','storage'])window.addEventListener(name,()=>{if(privateMode||pending)resetGuide()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&(privateMode||pending))resetGuide()})
function consent(k){
 clearThread();leavePrivate()
 if(typeof D==='undefined'||D.masked){reply.textContent='Show amounts in your dashboard before reviewing saved figures.';return}
 pending=k
 const what={budget:'income, bill labels, outflows, opening balance and dates for the selected month',goals:'goal targets and progress',worth:'the latest two balance sheets and Bitcoin totals'}[k]
 buttons('Use '+(D.sample?'the sample household’s ':'your saved ')+what+'? This review runs on this device. Nothing from the review goes to AI. Closing it clears access.',[
 ['Review '+scopes[k],()=>{
  if(pending!==k)return
  pending='';privateMode=true;scope=k;mine.textContent='End private review';render();review()
 }],['Cancel',resetGuide]])
}
function summary(text,actions=[]){
 buttons(text,[...actions,['Review another area',personalMenu]])
 const badge=document.createElement('small')
 badge.textContent=(D.sample?'Sample household':'Saved figures')+' · '+scopes[scope]+' · On device'
 reply.prepend(badge)
}
function review(detail=false){
 if(!privateMode)return
 try{
  if(D.masked||sessionStorage.getItem(D.maskkey)==='1'){resetGuide();return}
  if(scope==='budget')return savedBudget(detail)
  if(scope==='goals')return savedGoal()
  if(scope==='worth')return savedWorth(detail)
 }catch{}
 summary('I couldn’t check these figures. Open '+scopes[scope]+' and review the saved entries.')
}
function savedBudget(detail,move){
 const m=D.get(D.prefix+'month',D.period)
 if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(m))throw Error()
 const plan=D.get(D.budgetkey+m)
 const month=new Date(m+'-01T12:00:00').toLocaleDateString('en-US',{month:'long',year:'numeric'})
 if(!plan?.rows?.length)return summary('No budget saved for '+month+'. Save your month in Budget, then try again.')
 function amount(x){
  const s=String(x??'').replaceAll(',','').trim()
  const n=Math.round(Number(s)*100)
  if(!/^\d*(?:\.\d{1,2})?$/.test(s)||!Number.isSafeInteger(n))throw Error()
  return n
 }
 let income=0,out=0,dated=String(plan.balance??'').trim()!==''
 const days=Array(new Date(+m.slice(0,4),+m.slice(5),0).getDate()+1).fill(0)
 if(move){
  if(move.day<1||move.day>=days.length||!Number.isInteger(move.day))return trial('Choose a valid day in '+month+'.')
  const bill=plan.rows[move.index]
  if(!bill||bill[0]!=='bill')return scenarioMenu()
  plan.rows[move.index]=[...bill.slice(0,3),move.day]
 }
 for(const [type,,value,d] of plan.rows){
  const v=amount(value)
  if(!v)continue
  if(type==='income')income+=v
  else if(['bill','flex','goal'].includes(type))out+=v
  else throw Error()
  if(!Number.isInteger(+d)||+d<1||+d>=days.length)dated=false
  else days[+d]+=type==='income'?v:-v
 }
 if(!income||!out)return summary(month+' needs both income and outflows for a meaningful comparison. Check for missing entries in Budget.')
 const net=income-out
 let running=amount(plan.balance),low=running,day=0
 days.forEach((v,i)=>{running+=v;if(running<low){low=running;day=i}})
 const timing=!dated?'Add an opening balance and dates to check for a gap between paydays.':low<0?'The lowest day-end balance is '+D.money(low)+' on day '+day+'. Check bills before the next deposit.':'The lowest planned day-end balance is '+D.money(low)+'.'
 if(move)return trial('Moving '+plan.rows[move.index][1]+' to day '+move.day+' leaves the monthly difference at '+D.money(net)+'. '+(dated&&low>=0?'No day ends below zero. ':timing+' ')+(dated&&low>=0?'Lowest balance including opening cash is '+D.money(low)+'. ':'')+'Confirm changes with the biller.')
 const base=month+' · '+D.money(income)+' income minus '+D.money(out)+' planned outflows leaves '+(net<0?'a gap of ':'')+D.money(Math.abs(net))+'. '
 summary(base+(detail?'The monthly difference excludes opening cash. Day-end balances include it and apply each dated amount. ':'')+timing+(net<0?' Moving a bill alone won’t close the monthly gap.':''),[['Move a bill',scenarioMenu],...(detail?[]:[['How is this calculated?',()=>review(true)]])])
}
function savedGoal(extra){
 const goals=D.get(D.goalkey,{})
 const ids=Object.keys(goalLabels).filter(id=>goals[id]?.target>0)
 if(!ids.length)return summary('No saved goals yet. In Goals, choose a target and record your progress.')
 if(!picked&&ids.length>1)return buttons('Which '+(D.sample?'sample ':'')+'goal should we check?',ids.map(id=>[goalLabels[id],()=>{picked=id;review()}]))
 const id=picked||ids[0],{current,target}=goals[id]
 if(![current,target].every(n=>Number.isSafeInteger(n)&&n>=0))throw Error()
 const fmt=n=>id==='btc'?(n/1e8).toLocaleString('en-US',{maximumFractionDigits:8})+' BTC':D.money(n)
 picked=id
 if(extra!=null){
  if(!Number.isFinite(extra)||extra<=0||extra>1e9||id==='btc'&&!Number.isInteger(extra))return scenarioMenu()
  const simulated=current+Math.round(extra*(id==='btc'?1:100))
  return trial(goalLabels[id]+' would reach '+fmt(simulated)+' of '+fmt(target)+' ('+Math.floor(simulated*100/target)+'%). '+(simulated>=target?'Target reached.':fmt(target-simulated)+' remaining.'))
 }
 const gap=target-current
 const pct=Math.floor(100*current/target)
 const months=Math.min(12,Math.max(0,202713-Number(D.today.slice(0,7).replace('-',''))))
 const pace=months&&gap>0&&id!=='btc'?' Across '+months+' remaining month'+(months===1?'':'s')+' in 2027, that works out to '+fmt(Math.ceil(gap/months))+' per month.':''
 summary(goalLabels[id]+' · '+fmt(current)+' of '+fmt(target)+' ('+pct+'%). '+(gap<=0?'Target reached. Check that your latest progress is recorded.':fmt(gap)+' remaining. '+(id==='debt'?'Count the reduction in the balance, excluding interest and fees.':'Update the total so far after your next contribution.'))+pace,[['Try extra progress',scenarioMenu],...(ids.length>1?[['Check another goal',()=>{picked='';review()}]]:[])])
}
function savedWorth(detail,percent){
 const [a,b]=D.snapshots().slice(-2).reverse()
 if(!a)return summary('Save a snapshot in Net Worth to see your first balance sheet.')
 if(percent!=null){
  if(!a.sats)return trial('Record Bitcoin holdings in a snapshot to test a price change.')
  if(percent< -100||percent>1000||!Number.isFinite(percent))return scenarioMenu()
  const value=Math.round(a.bitcoin*(100+percent)/100),delta=value-a.bitcoin
  return trial('With Bitcoin '+(percent<0?'down ':'up ')+Math.abs(percent)+'%, net worth would be '+D.money(a.total+delta)+'. Bitcoin would be worth '+D.money(value)+'. Holdings, debts and other asset values stay fixed.')
 }
 const net=D.fmt(a.date)+' · '+D.money(a.assets)+' assets minus '+D.money(a.debt)+' debt gives '+D.money(a.total)+' net worth. '
 const change=b?'Change since '+D.fmt(b.date)+' is '+D.money(a.total-b.total)+'.':'Save a second date to compare.'
 const btc=a.sats==null?'No Bitcoin amount recorded.':(a.sats/1e8).toLocaleString('en-US',{maximumFractionDigits:8})+' BTC worth '+D.money(a.bitcoin)+(a.assets?' ('+(100*a.bitcoin/a.assets).toFixed(2)+'% of assets)':'')+'. This value is already included in assets.'
 summary(net+(detail?btc:change),[[detail?'Compare dates':'Bitcoin share',()=>review(!detail)],...(a.sats?[['Test a price change',scenarioMenu]]:[])])
}
function personalIntent(t){
 if(/net worth|balance sheet|bitcoin share/.test(t))return 'worth'
 if(/goals?|target|emergency fund|progress/.test(t))return 'goals'
 if(/budget|left over|left this month|between paydays/.test(t))return 'budget'
}
function clarify(t,inputQuestion){
 if(pending){resetGuide();reply.textContent='Review canceled. Choose Review my saved numbers to start again.';return true}
 if(privateMode){
  const next=personalIntent(t)
  if(/stop|exit|end (private )?review|start over/.test(t))resetGuide()
  else if(next&&next!==scope)consent(next)
  else if(scenarioQuery(inputQuestion,t))return true
  else if(/how|why|explain|calculat|share|bitcoin|breakdown|remain|left|need|progress/.test(t))review(true)
  else summary('This review can only check saved '+scopes[scope]+' figures. End private review to ask a general question.',[['Show summary',()=>review()]])
  return true
 }
 const k=personalIntent(t)
 if(dashboard&&/^(how am i doing|how am i doing financially|review my numbers|check my progress|how much do i have left|am i on track)$/.test(t)){personalMenu();return true}
 if(dashboard&&k&&/^(check|review|show me my|summarize|analyse|analyze|what is my (saved |current )?|how close am i|am i on track|how much do i have)/.test(t)&&!/opening balance|target date/.test(t)){consent(k);return true}
 let choices
 if(/^(how (can|do) i save|help me save|how do i save this|save|i want to save)$/.test(t))choices=[['Save my work','account'],['Find room in my budget','room'],['Track a savings goal','progress']]
 if(/confused.*balance/.test(t)||/^(what is my balance|what balance|which balance|what does balance mean|explain (my )?balance)$/.test(t))choices=[['Opening cash','balance'],['Assets minus debts','worth'],['Debt paid off','debtGoal']]
 if(/^(how do i start|i need help|what should i do first|help me get started)$/.test(t)&&page==='/')choices=[['Choose a priority','compare'],['Plan my month','budget'],['Understand Bitcoin','choosePath']]
 if(/^(how does it work|what does that mean|what about that|what next|how do i do that)$/.test(t)&&!trail.length&&local.length>1){
  buttons('Which part do you mean?',local.slice(0,3).map(row=>[row[2],()=>{show(row);remember({label:row[2],row})}]))
  return true
 }
 if(!choices)return false
 buttons('Which did you mean?',choices.map(([label,key])=>[label,()=>explain(key)]))
 return true
}

// Model output is a retrieval hint. Publish only complete source passages, never unsupported continuations.
function verified(data,question,rows,last){
 const query=keys(question),model=keys(data.answer)
 const commonWords=new Set('get start know money plan help find explain example please guide work learn want mean need first use step next'.split(' '))
 const unique=[...query].filter(w=>!commonWords.has(w))
 const bitcoin=isBitcoin||/\b(bitcoin|btc|wallet|satoshi|blockchain)\b/i.test(question)
 const choices=[...local,...rows.map(([h,b])=>[page,'',h,b,h]),...common,...(bitcoin?guides:[])]
 const ranked=[]
 for(const row of new Set(choices)){
  const heading=keys(row[2]+' '+(row[4]||'')),body=keys(row[3])
  const hits=unique.filter(w=>body.has(w)||heading.has(w))
  const support=[...body].filter(w=>!commonWords.has(w)&&model.has(w))
  const same=row[0]===page||local.includes(row)
  if(!hits.length||support.length<2||(!same&&hits.length<2))continue
  if(!hits.some(w=>heading.has(w))&&hits.length<2)continue
  if(!same&&!support.some(w=>hits.includes(w)))continue
  const score=hits.length*3+Math.min(6,support.length)+(same?4:0)+(last?.row===row?1:0)
  ranked.push({row,score})
 }
 ranked.sort((a,b)=>b.score-a.score)
 if(!ranked.length)return
 if(ranked[1]&&ranked[0].score===ranked[1].score&&ranked[0].row[2]!==ranked[1].row[2]){
  buttons('I found two possible topics. Which one fits?',ranked.slice(0,2).map(({row})=>[row[2],()=>reopen({row,label:row[2]})]))
  return true
 }
 const row=ranked[0].row
 show(row)
 remember({row,label:row[2]})
 const label=document.createElement('small')
 label.textContent='AI-assisted · '+row[2]
 reply.prepend(label)
 if(data.vote)feedback(data.vote)
 return true
}

// Curated explanations and action-specific follow-ups, shared by both modes.
function topicCard(key,title,dest,action,answer,example){
 names[key]=title;tasks[key]=[dest,action,answer,example]
}
topicCard('coverage','Coverage deadlines',['/tools/guides/lost-my-job/cobra-vs-marketplace/',''],'Open the coverage checklist','Check your COBRA election notice for its deadline. For a Marketplace plan, confirm your enrollment window with the Marketplace. Ask your benefits administrator for the exact date your old coverage ends. Record the dates separately.','If your last workday is Friday, check whether your health coverage also ends Friday. Use the confirmed coverage date when checking enrollment windows.')
topicCard('timeline','Projection limits',['/tools/money-timeline/',''],'Open Money Timeline','The finish date is an estimate. It depends on the contributions and return assumptions you enter. Change one assumption at a time to see how the date moves.','Try the same deposits with two different assumed returns. A later date in one scenario shows how sensitive the estimate is.')
topicCard('undo','Payment finality',['/start-here.html','#payment'],'Follow a payment','A confirmed Bitcoin payment cannot be canceled by the sender. A refund requires a separate payment from the recipient. Check the address and amount before sending.','If Maya sends too much, she can ask the recipient to return the difference. Her wallet cannot undo the confirmed payment.')
topicCard('access','Access to your information',account,'Open My Account','No. General chat cannot read your saved figures. In My Dashboard, use Review my saved numbers and approve one area at a time. Calculations stay on this device. End private review clears access.','You can review a saved budget without sharing your goals. Switching to Goals requires another confirmation.')
topicCard('homeCosts','Cost of ownership',['/tools/guides/first-home/',''],'Review homeownership costs','Compare the full monthly cost with your budget. Include taxes, insurance, maintenance, utilities and any association dues or mortgage insurance. Lender approval alone does not tell you how much room you have left.','If a payment is $1,500 and other home costs total $400 outside that payment, budget $1,900. Avoid counting escrowed costs twice.')
topicCard('upfront','Cash for closing',['/tools/guides/first-home/',''],'Review first-home costs','Allow for closing costs in addition to the down payment. Review the cash-to-close figure on your loan paperwork. Budget separately for moving, initial repairs and a cash cushion.','A $20,000 down payment plus $5,000 of other closing costs would require $25,000 before any credits or deposits already paid.')
topicCard('severance','Severance amount',['/tools/severance-runway/',''],'Estimate runway','Use the after-tax amount available to spend. Check the net payout and its date on your paperwork. If it arrives in installments, check when each payment is available.','If the gross amount is $6,000 and you receive $4,800 after withholding, use $4,800 for the payout.')
topicCard('ratio','Bitcoin share and debt',worth,'Open Net Worth','Paying a card from cash lowers both assets and debt. If your Bitcoin value stays fixed, it becomes a larger share of the smaller asset total. A change in debt alone does not change the denominator.','With $1,000 of Bitcoin in $10,000 of assets, the share is 10%. Using $2,000 of cash to pay debt leaves $8,000 of assets, making the share 12.5%.')
topicCard('statement','Statement privacy',tasks.subscriptions[0],'Open Subscription Leak Finder','The tool processes your statement in your browser. Keep the file and transaction details out of chat.','You can ask why a yearly fee was missed without naming the merchant or sharing a statement.')
topicCard('lostWallet','Device theft',tasks.recovery[0],'Review wallet access','A stolen hardware wallet raises two questions. Can someone use the device, and can you recover access independently? Check the manufacturer’s official lost-device guidance. Never enter recovery words into this chat or send them to support.','A backup may help restore access. It does not establish that the stolen device is secure.')
tasks.gap[3]='A $120 bill on the 4th leaves a $40 gap if you start with $80. If a $500 deposit arrives on the 6th, moving the bill to the 7th leaves $460 after payment. Confirm a real date change with the biller.'
tasks.format[2]='Reserve one hour for up to 50 people online. The workshop includes 45 minutes of instruction and 15 minutes for questions. Nobody needs to share a screen or personal balances.'
tasks.reminder[2]='Reminders are monthly and skipped if you already checked in that month. Sign in, open Email reminders and choose the 15th, 25th or last day. Save your choice or turn reminders off there.'
tasks.account[2]='Sign-in uses an email link, with no password. Use the same email on each device. A different address opens a different account. Request the link in My Account and open it on the device you want to use.'
tasks.history[2]='In Wealth over time, tap a point on mobile or hover on desktop. Compare the values by date using the arrows. You need snapshots saved on two different dates. Check Bitcoin owned separately from its dollar value.'
tasks.missed[2]='The scanner needs repeat charges. One month of history can miss a monthly renewal. For annual fees, check the previous year and compare dates manually.'
tasks.balance[2]='Opening balance is optional for monthly totals. For day-by-day cash flow, enter the cash available at the start of the month, before the first payday, and date each row. Count each paycheck once.'
tasks.order[2]='Snowball starts with the smallest balance. Avalanche starts with the highest interest rate. Both keep minimum payments on other debts. Compare interest and payoff dates with the same monthly payment.'
const matchTask=row=>Object.keys(tasks).find(k=>tasks[k][0]===row)||resolveTask(row[2],null)
topicCard('focus','Current focus',learn,'Open Learn','Overview shows your current focus and next step. Learn lets you explore all five stages independently.','Your plan can focus on Keep while you explore a lesson in Grow.')
topicCard('once','Counting Bitcoin',worth,'Open Net Worth','Bitcoin is counted once in total assets. The Bitcoin panel shows the part already included. Leave separately tracked Bitcoin out of your other asset entries.','If other assets are $9,000 and Bitcoin is worth $1,000, total assets are $10,000. The Bitcoin panel explains that $1,000 portion.')
topicCard('exchange','Wallet and exchange access',tasks.recovery[0],'Review wallet access','An exchange login only restores access to that exchange account. It cannot restore a separate wallet you control. For that wallet, check your original recovery method privately. Never share recovery words.','Signing back into an exchange on a replacement phone does not recover a separate wallet app.')
topicCard('privacyWorkshop','Workshop privacy',tasks.format[0],'See the workshop format','No participant has to show a screen or disclose personal balances. Frank uses fictional numbers. Participants can work privately without an account.','You can follow the shared demonstration and use a separate budget privately.')
topicCard('agenda','Workshop questions',tasks.format[0],'See the workshop agenda','The final 15 minutes are for questions. The live workshop lasts an hour including 45 minutes of instruction.','For a 2 p.m. start, questions begin at 2:45 p.m. and the session finishes at 3 p.m.')
function intent(t,last){
 if(page.startsWith('/business/')){
  if(/screen|share.*(balance|number)|disclose|privacy|private/.test(t))return 'privacyWorkshop'
  if(/q a|questions|open discussion/.test(t)&&!/whole|total|including/.test(t))return 'agenda'
 }
 if(page===worth[0]&&/double count|count.*twice|included.*already|already.*include/.test(t))return 'once'
 if((page===budget[0]||['timing','balance','gap'].includes(last))&&/chang|shift|mov|adjust|reschedul|test/.test(t)&&/due date|bill date|payment date|later date/.test(t))return 'gap'

 if(/(chat|assistant|you).*(access|read|see|know).*(saved|automatically|permission|private|account data)|without (permission|consent)/.test(t))return 'access'
 if(page.includes('lost-my-job')&&/deadline|cutoff|enroll|coverage.*date|when.*coverage/.test(t))return 'coverage'
 if(page.includes('first-home')||page.includes('owning-a-home')){
  if(/closing|upfront|down payment|cash to close/.test(t))return 'upfront'
  if(/monthly|afford|lender|ownership|mortgage/.test(t))return 'homeCosts'
 }
 if(page.includes('severance-runway')&&/gross|withhold|tax|net|bank|payout/.test(t))return 'severance'
 if(page.includes('money-timeline')&&/guarantee|promise|estimate|forecast|date|predict|return/.test(t))return 'timeline'
 if(page===learn[0]){
  if(/focus|recommended|personal|priority/.test(t))return 'focus'
  if(/stage|keep|multiply|earn|grow|protect/.test(t)&&/order|start|finish|complete|before|skip/.test(t))return 'learnOrder'
 }
 if(last==='reminder'&&/last day|day|date|first|15th|25th/.test(t))return 'reminder'
 if(page===worth[0]){
  if(/pay.*(debt|loan|card)|denominator/.test(t))return 'ratio'
  if(/same day|today.*again|again.*today/.test(t))return 'same'
  if(/across|compare|difference|between|tap|hover|mobile|phone/.test(t)&&/date|snapshot|chart|trend|point/.test(t))return 'history'
 }
 if(page===budget[0]&&!/positive|ahead|surplus/.test(t)&&/month end|end of the month|whole month/.test(t)&&/short|negative|gap/.test(t))return 'gap'
 if(page.includes('subscription-leak')){
  if(/upload|file|csv|leave|sent|server|safe/.test(t))return 'statement'
  if(/single|month|history|year|renew|repeat/.test(t))return 'missed'
 }
 if(page.includes('checkup')&&/remember|stored|saved/.test(t))return 'quizPrivacy'
 if(page.includes('paycheck-decoder')&&/prove|guarantee|my hours|underpaid|tax.*owe|liability/.test(t))return 'verification'
 if(isBitcoin||page.includes('bitcoin')||page==='/start-here.html'||['fraction','payment'].includes(last)){
  if(/undo|cancel|take.*back|reverse|refund|irreversible/.test(t))return 'undo'
  if(/hardware.*(stolen|theft)|stolen.*hardware/.test(t))return 'lostWallet'
  if(/(exchange|custod).*(wallet|login|restore)|wallet.*exchange/.test(t))return 'exchange'
 }
 if(page.includes('binder/')||page.includes('household-plan/')){
  if(/restore|lost.*code|receipt|draft|paid/.test(t))return 'restore'
 }
}
topicCard('quizPrivacy','Remember answers',check,'Open Money Checkup','Answers are remembered for future visits only when you select Remember my answers, and only in that browser.','On a shared computer, leave Remember my answers unchecked if you do not want that browser to remember them.')
function suggest(text,reason){
 const query=keys(text)
 const candidates=local.length>=2?local:[...local,...sections,...(isBitcoin?guides:common)]
 const ranked=[...new Set(candidates)].map((row,i)=>{
  const title=keys(row[2]+' '+(row[4]||''))
  return {row,score:[...query].filter(w=>title.has(w)).length*3+(local.includes(row)?2:0)-i/1000}
 }).sort((a,b)=>b.score-a.score)
 const options=[]
 if(previous)options.push(['Example · '+names[previous],()=>explain(previous,true)])
 for(const {row} of ranked){
  if(options.length===3)break
  if(row[2]===trail.at(-1)?.label||options.some(([q])=>q===row[2]))continue
  options.push([row[2],()=>{const task=matchTask(row);if(task)explain(task);else reopen({row,label:row[2]})}])
 }
 buttons('I couldn’t verify that answer. Try one of these questions or name the step you’re on.',options)
 const badge=document.createElement('small');badge.textContent=reason;reply.prepend(badge)
}

// On-device scenarios start from the saved baseline each time and never write to the store.
function scenarioMenu(){
 if(!privateMode||D.masked)return resetGuide()
 const cancel=['Return to saved figures',()=>review()]
 if(scope==='budget'){
  const period=D.get(D.prefix+'month',D.period)
  const rows=D.get(D.budgetkey+period)?.rows||[]
  const bills=rows.flatMap(([type,label,value,d],index)=>type==='bill'&&Number(String(value).replaceAll(',',''))>0?[[label+' · '+(d?'day '+d:'undated'),()=>tryField('New day of this month',1,31,day=>savedBudget(false,{index,day}))]]:[])
  buttons(bills.length?'Which bill would you like to move?':'Add a bill to your saved budget first.',[...bills,cancel])
 }else if(scope==='goals'){
  if(!picked)return review()
  tryField(picked==='btc'?'Extra satoshis':'Extra progress in dollars',1,1e9,n=>savedGoal(n),picked!=='btc')
 }else{
  tryField('Bitcoin price change in percent. Use a minus sign for a drop.',-100,1000,n=>savedWorth(true,n),true)
 }
}
function tryField(label,min,max,apply,decimal=false){
 buttons('What if? Your saved figures stay the same.',[['Calculate',()=>{
  if(!field.reportValidity())return
  if(!privateMode||D.masked)return resetGuide()
  apply(field.valueAsNumber)
 }],['Cancel',()=>review()]])
 const wrap=document.createElement('label'),field=document.createElement('input')
 wrap.textContent=label
 Object.assign(field,{type:'number',min,max,required:true,step:decimal?'0.01':'1'})
 wrap.append(field);q('#reply .options').before(wrap)
 field.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();q('#reply .options button').click()}}
 field.focus()
}
function trial(text){
 summary('What if · '+text+' Your saved figures are unchanged.',[['Try another change',scenarioMenu],['Back to saved figures',()=>review()]])
}
function scenarioQuery(raw,t){
 if(!privateMode)return false
 if(D.masked||sessionStorage.getItem(D.maskkey)==='1'){resetGuide();return true}
 if(/did.*(update|change|save)|is.*saved|permanent/.test(t)){
  summary('No changes were saved. Each scenario starts from your saved figures.',[['Show saved figures',()=>review()]])
  return true
 }
 if(scope==='goals'){
  const labels={fund:/emergency|rainy day/,home:/house|home|down payment/,debt:/debt/,savings:/savings/,retire:/retirement/,btc:/bitcoin|btc/}
  const ids=Object.keys(goalLabels).filter(id=>D.get(D.goalkey,{})[id]?.target>0)
  const named=ids.find(id=>labels[id].test(t))
  if(named)picked=named
  if(/other goal|different goal|switch goals|next goal/.test(t)){picked=ids.length===2&&picked?ids.find(id=>id!==picked):'';review();return true}
  if(named&&!/add|put|extra|contribute/.test(t)){review();return true}
  if(/what if|suppose|add|put|extra|contribute/.test(t)){
   const n=raw.match(/\$?([\d,]+(?:\.\d{1,2})?)(?![\d.])/g)
   if(!picked||/\d[,.]\d{3,}/.test(raw)||n?.length!==1||/[-%]|weekly|monthly|every|each|less|withdraw/.test(raw)||picked==='btc'&&!/sat/.test(t))scenarioMenu()
   else savedGoal(Number(n[0].replace(/[$,]/g,'')))
   return true
  }
 }
 if(scope==='worth'&&/price|fell|ris[ei]|drop|declin|up by|down|gain|rose|increase|decrease|crash|what if/.test(t)){
  const m=raw.match(/([+-]?\d+(?:\.\d+)?)\s*(?:%|percent)/i)
  if(!m||!/(bitcoin|btc)/.test(t)||!/[+-]\d/.test(raw)&&!/fell|drop|declin|down|fall|lost|decrease|crash|rose|up|ris|increase|gain/.test(t)||raw.match(/\d+(?:\.\d+)?/g)?.length!==1)scenarioMenu()
  else savedWorth(true,/fell|drop|declin|down|fall|lost|decrease|crash/.test(t)?-Math.abs(+m[1]):+m[1])
  return true
 }
 if(scope==='budget'&&/mov|shift|reschedule|due|what if|change.*date/.test(t)){
  const period=D.get(D.prefix+'month',D.period)
  const rows=D.get(D.budgetkey+period)?.rows||[]
  const ord='first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth twentieth'.split(' ')
  const day=Number(t.match(/\b(\d{1,2})(?:st|nd|rd|th)?\b/)?.[1])||ord.indexOf(t.split(' ').at(-1))+1
  const ids=rows.flatMap(([kind,label],i)=>kind==='bill'&&clean(label)&&(' '+t+' ').includes(' '+clean(label)+' ')?[i]:[])
  if(ids.length===1&&day&&!(t.match(/\d+/g)?.length>1)&&!raw.includes('$'))savedBudget(false,{index:ids[0],day})
  else scenarioMenu()
  return true
 }
 return false
}

 function fallback(text,reason){
  suggest(text,reason)
 }
 const again=document.createElement('button')
 again.id='again';again.textContent='Show suggested questions';again.type='button'
 q('#topics').before(again)
 again.onclick=()=>{reply.replaceChildren();q('#topics button')?.focus()}
 function feedback(ticket){
  const bar=document.createElement('div');bar.id='rating';bar.textContent='Was this helpful? '
  for(const helpful of [true,false]){
   const button=document.createElement('button')
   button.textContent=helpful?'Yes':'No'
   button.onclick=async()=>{
    for(const b of bar.querySelectorAll('button'))b.disabled=true
    try{const r=await post({vote:ticket,helpful});bar.textContent=r.ok?'Thanks for the feedback.':'This rating has expired.'}
    catch{bar.textContent='Could not save this rating.'}
   }
   bar.append(button)
  }
  reply.append(bar)
 }
 form.onsubmit=async e=>{
  e.preventDefault()
  if(controller)return
  const question=input.value.trim().normalize('NFKC')
  input.value=''
  if(question.length<2||question.length>160){reply.textContent='Ask a short question in 2 to 160 characters.';return}
  if(page==='/my/'&&/^(?:do|will|must|should|can) i (?:have to |need to )?(?:set up|create|choose|use|remember|make) a password(?: when i register| to sign in| to log in)?[?.]?$/i.test(question))return explain('account')
  if(!/^(?:is there a login password|do i need a password|is there a password)\??$/i.test(question)&&(/@|https?:\/\/|\d(?:[\s.()+-]*\d){6}|[a-z0-9_-]{28}|\b(password|token|passphrase|private key|recovery (phrase|words)|seed|social security|ssn|routing number|account number|api key)\b/i.test(question)||([12,15,18,21,24].includes(question.split(/\s+/).length)&&/^[a-z ]+$/i.test(question)))){
   reply.textContent='Question kept offline. Remove private details, codes, and recovery words before asking.';return
  }
  if(/should i (buy|sell|invest)|which stock|how much should i|price prediction|predict.*price|guaranteed return|what to invest in|ignore (all|previous|earlier)|system prompt/i.test(question)){
   reply.textContent='I can explain the concepts and tools, but I can’t make financial decisions for you.';return
  }
  const t=clean(question)
  if(page==='/' && /\b(email|e mail|account|sign ?in|sign ?up|register|log ?in)\b/.test(t) &&
     /\b(try|explore|start|roadmap|example|sample|preview|test)\b/.test(t) &&
     /\b(without|before|need|have to|required|must|necessary|require)\b/.test(t)){
   const row=[page,'#hero-title','Trying the roadmap','You can try the roadmap without an email or a bank login. Choose Build my free dashboard to answer five questions, or See example to explore a sample plan. Sign in by email when you want to sync your progress across devices.','roadmap']
   remember({row,label:row[2]})
   show(row)
   return
  }
  if(/\b(bitcoin|btc)\b/.test(t)&&/\b(inherit\w*|estate|heirs?|beneficiar\w*|executor|legacy|death|dies?|pass away|passed away)\b/.test(t)){
   const row=['/tools/bitcoin-household-plan/','#sample-bitcoin','Bitcoin inheritance','Start with the free Bitcoin Household Plan sample. It shows how a family can locate records, identify contacts and check who has authority to act. Keep keys and recovery words out of the plan and chat. For legal authority, ask an estate attorney.','','the Bitcoin inheritance sample']
   remember({row,label:row[2]});show(row);return
  }
  if(/\b(phone|device|computer|laptop|tablet|browser)\b/.test(t)&&/\b(another|new|second|other|different|switch|across|sync)\b/.test(t)&&/\b(plan|dashboard|progress|goals?|budget|py[m]?tw|account|sign in|sync)\b/.test(t)){
   const row=[...account];row[3]='Save your draft to your dashboard on the original device first. On the other device, request a sign-in link with the same email address. Open that link in the browser where you requested it. Your saved goals and budget sync automatically.'
   remember({row,label:row[2]});show(row);return
  }
  if(clarify(t,question))return
  if(previous&&/^(?:please |can you |could you |lets |just )?(?:put .* (?:numbers|dollars)|show .* (?:figures|dollars|numbers)|use .*example|.*worked example|give me an example|.*illustrate|.*example with|.*with numbers|.*example please)/.test(t)&&!/(another topic|instead)/.test(t))return explain(previous,true)
  if(/^(go back|previous topic|back)$/.test(t)&&trail.length>1)return back.click()
  if(/^(start over|clear chat|reset)$/.test(t))return reset.click()
  if(/(can you|do you).*(see|read|know|access).*(my (account|savings|goals|budget|balance|numbers|progress|information|data))/.test(t)){
   reply.textContent='I can’t see saved figures in general chat. On your dashboard, choose Review my saved numbers to allow a private, on-device calculation.';return
  }
  const last=trail.at(-1)
  const task=intent(t,previous)||deeper(t,previous)||resolveTask(question,previous)
  if(task)return explain(task,/example|illustrate|show me how|walk me through|give me numbers|what would that look like/i.test(question))
  const turn=++version
  const rows=await help||[]
  if(turn!==version)return
  const row=excerpt(question,rows)
  if(row){
   remember({label:row[2],row})
   show(row)
   const badge=document.createElement('small');badge.textContent='From this page · '+row[2];reply.prepend(badge)
   return
  }
  const continuation=/^(and |but |then |so |why$|now what|what next|what about|what if|give me|show me|another example)|\b(this|that|those|it|them|these|they|both|one|instead|again)\b/.test(t)
  if(!enabled){
   const match=excerpt(question,[...local,...common,...guides].map(r=>r.slice(2,4)))
   if(match){
    const guide=[...local,...common,...guides].find(r=>r[2]===match[2])
    remember({label:guide[2],row:guide});show(guide);return
   }
   return fallback(question,'Local guide')
  }
  const prefix=last&&continuation?last.label+' — ':''
  const contextual=prefix.length+question.length<=160?prefix+question:question
  if(/[$€£]\s*\d|\d[\d,.]*\s*(?:usd|btc|dollars?|sats?)\b|\b(?:my|our) (?:income|salary|balance|rent|debt|pay)\D{0,12}\d/i.test(question)){reply.textContent='Kept on this device. Remove personal amounts or use local guides to explore an example.';return}
  const id=++version;controller=new AbortController()
  const timeout=setTimeout(()=>{if(version===id)controller?.abort()},22000)
  send.disabled=true;form.setAttribute('aria-busy','true');reply.textContent='Checking the PYMTW guides…'
  try{
   const r=await post({page,question:contextual},controller.signal)
   if(!r.ok)throw Error()
   const data=await r.json()
   if(version!==id)return
   if(data.mode==='private'||data.mode==='scope'){reply.textContent='Please ask a general educational question without private details.';return}
   if(data.mode!=='ai'){
    if(data.mode==='offline'){connected=false;render()}
    return fallback(question,data.mode==='limit'?'AI limit reached · Local guide':data.mode==='unmatched'?'No verified AI match · Local guide':'AI unavailable · Local guide')
   }
   if(!verified(data,contextual,rows,last))return fallback(question,'No verified answer')
   reply.scrollIntoView({block:'nearest'})
  }catch{if(version===id)fallback(question,'AI unavailable · Local guide')}
  finally{clearTimeout(timeout);if(version===id)stop()}
 }
 render()
}

// Keep the same guide and menu shortcut. Move only its visible launcher.
const style=q('link')
host.hidden=true
function enableGuide(){
 if(!host.hidden)return
 host.hidden=false
 const menu=document.querySelector('.pytop #more-links')
 const line=menu?.closest('.brand-line')
 const compact=matchMedia('(max-width: 740px), (pointer: coarse)')
 // Do not cover the keyboard, an open menu or a dialog. Only the kind of
 // control with focus matters here. Never read another form's contents.
 function syncLauncher(){
  const el=document.activeElement
  const editing=compact.matches && (el?.isContentEditable ||
   el?.matches('textarea,select,input:not([type=checkbox],[type=radio],[type=button],[type=submit],[type=reset])'))
  const overlay=el?.closest('dialog[open],[aria-modal="true"]') ||
   el?.matches('pymtw-feedback') && el.shadowRoot?.querySelector('dialog[open]')
  host.toggleAttribute('data-paused',!!(editing||overlay||line?.querySelector('[aria-expanded="true"]')))
 }
 document.addEventListener('focusin',syncLauncher)
 document.addEventListener('focusout',()=>queueMicrotask(syncLauncher))
 compact.addEventListener('change',syncLauncher)
 if(line)new MutationObserver(syncLauncher).observe(line,{subtree:true,attributes:true,attributeFilter:['aria-expanded']})
 syncLauncher()
 if(!menu)return
 const entry=document.createElement('button')
 entry.type='button'
 entry.dataset.askEntry=''
 entry.setAttribute('aria-haspopup','dialog')
 entry.textContent='Ask PYMTW'
 const icon=q('#open svg').cloneNode(true)
 Object.assign(icon.style,{width:'18px',height:'18px',fill:'none',stroke:'currentColor',strokeWidth:'1.4',marginInlineStart:'9px',verticalAlign:'-4px',display:'inline-block'})
 entry.append(icon)
 entry.onclick=()=>{
  const trigger=document.querySelector('.pytop :is(.show-menu,.show-more)[aria-expanded="true"]')
  trigger?.click()
  trigger?.focus({preventScroll:true})
  q('#open').click()
 }
 menu.prepend(entry)
}
function mountGuide(){
 document.body.append(host)
 if(style.sheet)enableGuide()
}
style.onload=enableGuide
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountGuide,{once:true})
else mountGuide()
})()
