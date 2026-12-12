(() => {
 'use strict';
 const $ = q => document.querySelector(q);
 const $$ = q => [...document.querySelectorAll(q)];
 const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const paths={
  wallet:'<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 9V6a3 3 0 0 1 3-3h12M16 14h5"/>',
  card:'<rect x="2" y="5" width="20" height="15" rx="3"/><path d="M2 10h20M6 16h5"/>',
  file:'<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v5h5M8 12h8M8 16h7"/>',
  down:'<path d="M4 5v14h16M7 8l5 5 4-3 3 5"/>',
  check:'<path d="M5 3h10l4 4v14H5zM15 3v5h5M8 14l3 3 5-6"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 2v6M16 2v6M3 10h18M7 14h4"/>',
  route:'<circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.7 5-5 2.7 2.7-5z"/>',
  home:'<path d="M3 11 12 4l9 7M5 10v11h14V10M10 21v-6h4v6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  bars:'<path d="M4 21v-7M9 21V6M14 21v-11M19 21V3M2 21h20"/>',
  search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  scale:'<path d="M12 4v17M4 8h16M5 8l-3 6a3 3 0 0 0 6 0L5 8ZM19 8l-3 6a3 3 0 0 0 6 0l-3-6ZM6 21h12"/>',
  book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21a2 2 0 0 1 2-2h13v2H6M8 7h7"/>',
  car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14"/><circle cx="7.5" cy="19" r="1.5"/><circle cx="16.5" cy="19" r="1.5"/>',
  heart:'<path d="M12 20s-8-4.6-8-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.8C20 15.4 12 20 12 20z"/>',
  bitcoin:'<path d="M9 3v18M13 3v18M7 5h7a4 4 0 0 1 0 8H7h8a4 4 0 0 1 0 7H7"/>',
 };
 const icon = type => `<svg aria-hidden="true" viewBox="0 0 24 24">${paths[type]||paths.wallet}</svg>`;
 const toolData=[
  {slug:'subscription-leak-finder',title:'Subscription leak finder',desc:'Find recurring charges in a bank statement.',moment:'starting',live:true,icon:'wallet',kw:'subscription recurring streaming cancel bank statement bills spending budget',preview:'See what you pay each month',detail:'Review recurring charges in your statement, privately in your browser.'},
  {slug:'credit-card-optimizer',title:'Credit card optimizer',desc:'Understand which type of rewards card fits your spending.',moment:'starting',live:true,icon:'card',kw:'credit card rewards points cashback cash back groceries miles',preview:'Compare possible rewards',detail:'Actual recommendations depend on spending and current card terms.'},
  {slug:'paycheck-decoder',title:'Paycheck decoder',desc:'Understand your pay stub with private photo/PDF import or manual entry.',moment:'starting',live:true,icon:'file',kw:'paycheck salary taxes withholding paystub deductions',preview:'See where your pay goes',detail:'Review your pay-stub amounts and see how gross pay becomes take-home pay.'},
  {slug:'rent-vs-buy',title:'Rent vs. buy reality check',desc:'Look beyond rent or a mortgage payment.',moment:'purchase',live:true,icon:'home',kw:'home house buy rent mortgage first home afford down payment',preview:'Example: $300k mortgage ≈ $1,799/mo',detail:'6% fixed rate, 30 years, principal and interest only. Not a rent-versus-buy verdict.',demo:'loan'},
  {slug:'before-you-sign',title:'Before you sign',desc:'Spot hidden costs before agreeing to a loan or lease.',moment:'purchase',live:true,icon:'check',kw:'contract car loan lease sign fees financing offer purchase',preview:'Check the true cost first',detail:'Includes finance offers, leases and other commitments.'},
  {slug:'severance-runway',title:'Severance & job-loss runway',desc:'Explore your financial runway after a job change.',moment:'unexpected',live:true,icon:'route',kw:'lost my job fired laid off severance job loss unemployment benefits',preview:'Estimate your months of runway',detail:'Factors like benefits and job-search duration can change the answer.',demo:'runway'},
  {slug:'emergency-fund-runway',title:'Emergency fund runway',desc:'See how long available savings might cover essentials.',moment:'unexpected',live:true,icon:'clock',kw:'emergency savings cash runway income loss how long money last',preview:'Example: $12,000 ÷ $3,000 = 4 months',detail:'Assumes no income or unexpected expenses.',demo:'runway'},
  {slug:'debt-payoff-planner',title:'Debt payoff planner',desc:'Explore a realistic path to paying down a balance.',moment:'unexpected',live:true,icon:'down',kw:'debt pay off credit card debt balance loan interest avalanche snowball',preview:'See your estimated payoff date',detail:'Payment amount and APR affect the timeline.',demo:'debt'},
  {slug:'money-timeline',title:'Money timeline',desc:'Put your goals and big dates on one timeline.',moment:'ahead',live:true,icon:'calendar',kw:'future goals savings timeline plan retirement milestones',preview:'See when a goal could happen',detail:'See how changing your savings could move your goals closer.'},
  {slug:'explain-my-401k',title:'Explain my 401(k)',desc:'Understand your plan with private photo/PDF import or manual entry.',moment:'ahead',live:true,icon:'bars',kw:'401k retirement plan work employer investments',preview:'Understand what you own',detail:'Review contributions, employer matching, investment balances and estimated fees.'},
  {slug:'fee-x-ray',title:'Fee x-ray',desc:'See how investment costs may affect future value.',moment:'ahead',live:true,icon:'search',kw:'fee costs expenses investing advisor management',preview:'Reveal long-term fee impact',detail:'Uses your fee and investment assumptions.'},
  {slug:'roth-vs-traditional',title:'Roth vs. traditional',desc:'Compare different retirement tax treatments.',moment:'ahead',live:true,icon:'scale',kw:'roth traditional ira retirement taxes tax',preview:'Explore the tradeoffs',detail:'Actual taxes depend on personal circumstances and applicable law.'},
  {slug:'bitcoin-tax-lot-cleanup',title:'Bitcoin tax-lot cleanup',desc:'Review Bitcoin records privately and find missing costs.',moment:'ahead',live:true,icon:'bitcoin',kw:'bitcoin tax lot basis crypto',preview:'Organize your records',detail:'Import CSV records, resolve gaps and review account-specific FIFO lots.'},
  {slug:'bitcoin-dca-backtester',title:'Bitcoin DCA backtester',desc:'Compare historical regular-purchase scenarios.',moment:'ahead',live:true,icon:'bitcoin',kw:'bitcoin btc dca investing regular buying historical',preview:'Explore past outcomes',detail:'Historical results do not predict future returns.'}
 ];
 /* "Find the right tool." directory: topics, items and keywords come from tools/catalog.js
    (PT_CATS calculators, PT_GUIDES guides + checkup, PT_TOPICS). Add new tools and guides there,
    not here; toolData above only adds V7 icons and wording for existing calculators. */
 const categories=[...(window.PT_TOPICS||[]),{id:'all',name:'All tools & guides',desc:'Browse every tool and guide, organized by topic.'}];
 let selected='everyday',query='';
 const catalog = window.PT_CATS.flatMap(c => c.tools);
 catalog.forEach(s=>{if(!toolData.some(t=>t.slug===s.slug))toolData.push({slug:s.slug,title:s.name,desc:s.desc,live:s.live,icon:s.v7icon||'wallet',kw:''});});
 toolData.forEach(t => { const source = catalog.find(s => s.slug === t.slug); if(source){t.title=source.name;t.live=source.live;t.featured=source.featured;t.kw+=' '+source.kw.join(' ');} delete t.demo; });
 const guideData=(window.PT_GUIDES||[]).map(g=>({slug:g.slug,title:g.name,desc:g.desc,live:true,kind:g.kind||'guide',icon:g.v7icon||'book',kw:(g.kw||[]).join(' ')}));
 const extData=(window.PT_EXTERNAL||[]).map(e=>({slug:e.slug,url:e.url,title:e.name,desc:e.desc,live:true,kind:'external',icon:e.v7icon||'bitcoin',kw:(e.kw||[]).join(' ')})); // sister-site links, opened in a new tab
 const dirData=[...toolData.map(t=>({...t,kind:'tool'})),...guideData.filter(g=>!toolData.some(t=>t.slug===g.slug)),...extData];
 const kindLabel={guide:'Guide',start:'Start here',external:'External site'};
 function toolURL(t){if(t.url)return t.url;const path=t.slug.split('/').map(encodeURIComponent).join('/');return './'+path+'/';}
 function markup(t){
  const heading=selected==='all'&&!query.trim()?'h4':'h3';
  const tag=t.featured?`<span class="directory-tag">${esc(t.featured)}</span>`:kindLabel[t.kind]?`<span class="directory-tag">${kindLabel[t.kind]}</span>`:'';const inside=`<span class="directory-tool-icon">${icon(t.icon)}</span><div>${tag}<${heading}>${esc(t.title)}</${heading}><p>${esc(t.desc)}</p>${t.live?'':'<span class="planned-label">Coming soon</span>'}</div><span class="directory-tool-arrow" aria-hidden="true">${t.live?(t.url?'↗':'→'):''}</span>`;return t.live?`<a class="directory-tool${t.featured?' is-featured':''}${t.url?' is-external':''}" href="${esc(toolURL(t))}"${t.url?' target="_blank" rel="noopener"':''}>${inside}</a>`:`<article class="directory-tool is-planned">${inside}</article>`;}
 const categoryTools=category=>(category.slugs||[]).map(slug=>dirData.find(t=>t.slug===slug)).filter(Boolean);
 const topics=categories.filter(c=>c.id!=='all');
 // "All" view: each page once. Calculators in their first topic, guides and the checkup in "guides"; anything unlisted under "More".
 const homeTopic=t=>{const lists=topics.filter(c=>(c.slugs||[]).includes(t.slug));return (t.kind!=='tool'&&lists.find(c=>c.id==='guides'))||lists[0];};
 const unlisted={id:'more',name:'More',slugs:dirData.filter(t=>!homeTopic(t)).map(t=>t.slug)};
 const allGroups=[...topics,...(unlisted.slugs.length?[unlisted]:[])].map(c=>({...c,items:c.id==='more'?categoryTools(c):categoryTools(c).filter(t=>homeTopic(t)===c)})).filter(c=>c.items.length);
 $('#tool-categories').innerHTML=categories.map(c=>`<button type="button" class="category-button" data-category="${c.id}" aria-controls="tools-grid" aria-pressed="${c.id===selected}"><span>${esc(c.name)}</span><span class="category-count">${c.id==='all'?dirData.length:categoryTools(c).length}</span></button>`).join('');
 // Directory search: accent- and case-insensitive, 401(k) = 401k, word prefixes, every word must match (falls back to any word).
 const fold=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/\b(401|403|457)\s*\(?\s*([kb])\s*\)?/g,'$1$2').replace(/&/g,' and ').replace(/[^a-z0-9]+/g,' ').trim();
 const stop=new Set('a an and are at be can do for how i if in is it me my of on or should the to what when where which with you your why much just does need will would could have get'.split(' '));
 dirData.forEach(t=>{t.titleWords=fold(t.title).split(' ');t.words=fold(`${t.title} ${t.desc} ${t.kw} ${kindLabel[t.kind]||'tool calculator'} ${topics.filter(c=>(c.slugs||[]).includes(t.slug)).map(c=>c.name).join(' ')}`).split(' ');});
 const hit=(words,w)=>words.some(x=>x.startsWith(w)||(w.length>3&&/s$/.test(w)&&x.startsWith(w.slice(0,-1))));
 const rank=(words,w)=>words.some(x=>x===w||x===w.replace(/s$/,'')||x===w+'s')?2:hit(words,w)?1:0; // whole words beat prefixes
 const aliases=[
  [/family (financial |emergency )?binder|family finances|emergency binder|household documents/,['family-binder']],
  [/cobra|health (insurance|coverage|plan)|marketplace plan|obamacare|\baca\b|healthcare\.?gov|special enrollment|open enrollment|premium tax credit/,['guides/lost-my-job/cobra-vs-marketplace','guides/lost-my-job']],
  [/severance (agreement|package|offer|contract|terms|review|release|checklist)|separation agreement|release of claims|general release|waiver of claims|owbpa|non ?compete|non ?solicit|non ?disparage|clawback/,['guides/lost-my-job/severance-review','guides/lost-my-job']],
  [/(401|403|rollover|roll over|ira)[a-z0-9 ()]*checklist|checklist[a-z0-9 ()]*(401|403|rollover|roll over|ira)/,['guides/old-401k/checklist','guides/old-401k']],
  [/(car|auto|vehicle|dealer)[a-z ]*checklist|checklist[a-z ]*(car|auto|vehicle|dealer)/,['guides/true-cost-of-a-car/checklist','guides/true-cost-of-a-car']],
  [/(job loss|laid off|layoff|lost (my )?job|unemploy|severance)[a-z ]*checklist|checklist[a-z ]*(job|layoff|laid off|unemploy)/,['guides/lost-my-job/checklist','guides/lost-my-job']],
  [/(home|house|buyer|buying|closing|mortgage)[a-z ]*checklist|checklist[a-z ]*(home|house|buyer)|printable home/,['guides/first-home/checklist','guides/first-home']],
  [/\bcar\b|buy a vehicle|auto insurance/,['guides/true-cost-of-a-car','guides/true-cost-of-a-car/checklist']],
  [/baby|pregnan|newborn|child care|daycare|day care|parental leave|maternity|paternity/,['guides/true-cost-of-a-baby','emergency-fund-runway']],
  [/cost of owning|homeowner|property tax|home insurance|\bhoa\b|home maintenance|house maintenance|home repair|closing cost|pmi/,['guides/true-cost-of-owning-a-home','rent-vs-buy','guides/first-home']],
  [/wedding|engaged|engagement|marry|married|honeymoon/,['guides/true-cost-of-a-wedding','money-timeline']],
  [/where do i start|not sure|start with|overwhelmed|financial health|getting started|money mind/,['checkup']],
  [/lost my job|lose my job|losing my job|job loss|lost job|laid off|fired|unemployed|unemployment/,['guides/lost-my-job','severance-runway','emergency-fund-runway']],
  [/afford a home|buy a home|house(?! maintenance| repair)|mortgage|first home/,['guides/first-home','rent-vs-buy']],
  [/rollover|roll over|rolling over|old 401|cash out (my )?401|cashing out|rule of 55|left my job|leaving (a |my )?job|changing jobs|switching jobs|new job/,['guides/old-401k','explain-my-401k']],
  [/pay off|debt|credit card balance/,['debt-payoff-planner']],
  [/inherit|executor|estate plan|(?:a|my|last) will\b|^will$|if i die|my family|beneficiar|self custody|wallet inventory|letter of instruction/,['bitcoin-household-plan']],
  [/(bitcoin|btc) tax|tax lot/,['bitcoin-tax-lot-cleanup']],
  [/(bitcoin|btc) (dca|backtest)|dca backtest/,['bitcoin-dca-backtester']],
  [/roth|traditional ira/,['roth-vs-traditional']],
  [/emergency fund|savings last/,['emergency-fund-runway']],
  [/fees|investment fee/,['fee-x-ray']]
 ];
 function filterItems(q){const f=fold(q).replace(/(?:lose|losing) my job/,'lost my job'),words=f.split(' ').filter(w=>w&&!stop.has(w));if(!words.length)return {items:[],close:false};
  const scored=dirData.filter(t=>t.live).map((t,i)=>({t,i,n:words.filter(w=>hit(t.words,w)).length,s:words.reduce((a,w)=>a+Math.max(rank(t.titleWords,w)*2,rank(t.words,w)),0)+(f.length>2&&fold(t.title).includes(f)?5:0)+(f.length>2&&fold(t.kw).includes(f)?2:0)}));
  // Phrases can surface a guide even when the visitor uses different wording.
  // Keep exact matches for single terms and specific calculator names first.
  const phrase=aliases.find(([re])=>re.test(f));
  const preferred=phrase?phrase[1]:[];
  const all=scored.filter(x=>x.n===words.length),any=scored.filter(x=>x.n>0),list=all.length?all:any;
  const ordered=list.sort((a,b)=>b.n-a.n||b.s-a.s||a.i-b.i).map(x=>x.t);
  if(!all.length && preferred.length){
   const related=preferred.map(slug=>dirData.find(t=>t.live&&t.slug===slug)).filter(Boolean);
   if(related.length)return {items:related,close:false};
  }
  if(preferred.length && words.length>1 && !all.some(x=>fold(x.t.title).includes(f))){
   const lead=dirData.find(t=>t.slug===preferred[0] && t.live);
   if(lead && (all.some(x=>x.t===lead) || /buy (a |my )?car/.test(f)))return {items:[lead,...ordered.filter(t=>t!==lead)],close:false};
  }
  return {items:all.length?ordered:ordered.slice(0,5),close:!all.length&&any.length>0};
 }
 function renderTools(){
  const grid=$('#tools-grid');
  const searching=!!query.trim();
  picker.value=searching?'':selected;
  $('#reset-results').hidden=!searching;
  $('.back').hidden=true;
  if(searching){
   const {items,close}=filterItems(query),q=query.trim();
   $('.back').hidden=items.length<7;
   grid.innerHTML=items.length?`<section class="directory-group" aria-label="Search results"><div class="directory-tool-list">${items.map(markup).join('')}</div></section>`:`<div class="directory-empty"><p>Nothing matches “${esc(q)}” yet. Try a simpler word such as <em>debt</em>, <em>rent</em> or <em>401k</em>, choose a topic, or <a href="/tools/checkup/">take the 2-minute money checkup</a>.</p></div>`;
   $('#tool-list-title').textContent=close?'Closest matches':'Search results';
   $('#tool-list-desc').textContent=close?`No page matches every word in “${q}”. These match some of them.`:`${items.length} ${items.length===1?"match":"matches"} for “${q}”`;
   $('#tool-count').textContent=items.length?`${items.length} ${items.length===1?'match':'matches'} for “${q}”`:`No matches for “${q}”`;
   $$('.category-button').forEach(b=>b.setAttribute('aria-pressed','false'));
   return;
  }
  const category=categories.find(c=>c.id===selected);
  const groups=selected==='all'?allGroups:[{...category,items:categoryTools(category)}];
  grid.innerHTML=groups.map(c=>`<section class="directory-group" aria-label="${esc(c.name)}">${selected==='all'?`<h3 class="directory-group-title">${esc(c.name)}</h3>`:''}<div class="directory-tool-list">${c.items.map(markup).join('')}</div></section>`).join('');
  $('#tool-list-title').textContent=category.name;
  $('#tool-list-desc').textContent=selected==='bitcoin'?'Plan for your household, explore scenarios and organize your records.':category.desc;
  const items=groups.flatMap(c=>c.items),tools=items.filter(t=>t.kind==='tool').length,exts=items.filter(t=>t.kind==='external').length,guides=items.length-tools-exts;
  $('.back').hidden=items.length<7;
  const parts=[tools?`${tools} ${tools===1?'tool':'tools'}`:'',guides?`${guides} ${guides===1?'guide':'guides'}`:'',exts?`${exts} external ${exts===1?'link':'links'}`:''].filter(Boolean);
  const label=parts.length>2?parts.slice(0,-1).join(', ')+' & '+parts[parts.length-1]:parts.join(' & ');
  $('#tool-count').textContent=`${label}${selected==='all'?' in all topics':' in '+category.name.toLowerCase()}`;
  $$('.category-button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===selected)));
 }

 const searchBox=$('#directory-search'),searchInput=$('#directory-search-input'),searchClear=$('#directory-search-clear');
 const picker=$('#topic-picker');
 picker.add(new Option('Choose a topic',''));
 picker.options[0].disabled=true;
 for(const c of categories){
  const count=c.id==='all'?dirData.length:categoryTools(c).length;
  picker.add(new Option(c.name+' ('+count+')',c.id));
 }
 function setQuery(q){
  query=q;
  if(searchInput.value!==q)searchInput.value=q;
  searchClear.hidden=!q;
  renderTools();
 }
 function chooseTopic(id){
  const scrolledPastTitle=$('#tools').getBoundingClientRect().top<$('.pytop').offsetHeight;
  selected=id;
  setQuery('');
  if(scrolledPastTitle)$('#moments').scrollIntoView();
 }
 function resetSearch(){
  setQuery('');
  searchInput.focus();
 }
 searchBox.addEventListener('submit',e=>{
  e.preventDefault();
  const first=$('#tools-grid a.directory-tool');
  (first||$('#tools')).focus({preventScroll:true});
  $('#tools').scrollIntoView({block:'start'});
 });
 searchInput.addEventListener('input',()=>setQuery(searchInput.value));
 searchInput.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&searchInput.value){e.preventDefault();resetSearch();}
 });
 searchClear.addEventListener('click',resetSearch);
 $('#reset-results').addEventListener('click',resetSearch);
 $$('.category-button').forEach(b=>b.addEventListener('click',()=>chooseTopic(b.dataset.category)));
 picker.addEventListener('change',()=>chooseTopic(picker.value));
 $('.back').addEventListener('click',()=>searchInput.focus({preventScroll:true}));
 searchBox.hidden=false;
 $('.directory-layout').hidden=false;
 function readSearchLink(){
  if(!location.hash.startsWith('#search='))return;
  try{
   setQuery(decodeURIComponent(location.hash.slice(8)).slice(0,200));
   $('#tool-topics').scrollIntoView();
  }catch(_){}
 }
 renderTools();
 readSearchLink();
 window.addEventListener('hashchange',readSearchLink);
 // Count clicks on the featured binder offer, same event shape as tools.js (event/<page>/binder-click, placement as title).
 // Only the placement name is sent; nothing typed is ever recorded. Respects the same opt-outs as site-analytics.js.
 document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[data-binder-placement]');if(!a)return;
  if(navigator.doNotTrack==='1'||window.doNotTrack==='1'||navigator.globalPrivacyControl)return;
  try{if(typeof window.goatcounter?.count==='function')window.goatcounter.count({path:'event'+location.pathname.replace(/\/(index\.html)?$/,'')+'/binder-click',title:a.dataset.binderPlacement,event:true,referrer:''});}catch(_){}});
})();
