const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
const base=process.env.PREVIEW_URL;
assert.ok(['127.0.0.1','localhost'].includes(new URL(base).hostname));
const cases=[['paycheck-decoder','/tools/emergency-fund-runway/'],['emergency-fund-runway','/tools/subscription-leak-finder/'],['severance-runway','/tools/guides/lost-my-job/checklist/'],['bitcoin-dca-backtester','/bitcoin/#evaluate'],['bitcoin-retirement-drawdown','/tools/bitcoin-household-plan/']];
async function test(engine){
 const b=await engine.launch(engine===webkit?{}:{channel:'chrome'});
 try{
 const p=await b.newPage({reducedMotion:'reduce'});p.setDefaultTimeout(4800);
 await p.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort());
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 for(const width of [390,1280,320,768]){
 await p.setViewportSize({width,height:820});
 for(const [slug,target] of cases){
 await p.goto(base+'/tools/'+slug+'/?demo=1');
 const card=p.locator('.next:visible');
 await card.waitFor().catch(async e=>{console.log(slug,errors,await p.locator('.err,#pd-error').allInnerTexts());throw e});await p.evaluate(()=>document.fonts.ready);
 const href=await card.locator('a').evaluate(a=>a.href);
 assert.equal(href,base+target);
 assert.equal((await p.request.get(href)).status(),200);
 assert.ok(await card.evaluate(c=>c.scrollWidth<=c.clientWidth+1 && c.getBoundingClientRect().right<=innerWidth && c.querySelector('a').offsetHeight>=44),slug+' '+width);
 if(process.env.CAPTURE && engine===chromium && [390,1280].includes(width))await card.screenshot({path:process.env.CAPTURE+'/'+slug+width+'.jpg',quality:92});
 if(slug==='emergency-fund-runway'){
   await p.locator('[name=cash]').evaluate(el=>el.value='100000');
   await p.locator('[data-next]').click();
   assert.equal(await card.locator('a').evaluate(a=>a.href),base+'/tools/family-binder/');
 }
 if(slug==='paycheck-decoder'){
   await p.locator('#pd-net').fill('11');
   assert.equal(await card.count(),0);
   await p.locator('#pd-form [type=submit]').click();
   assert.equal(await card.count(),0);
 }
 }
 console.log('PASS',engine.name(),width);
 }
 assert.deepEqual(errors,[]);
 }finally{await b.close()}
}
(async()=>{if(!process.env.WK)await test(chromium);await test(webkit)})().catch(e=>{console.error(e);process.exitCode=1});
