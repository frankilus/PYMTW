const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const base=process.env.PREVIEW_URL || 'http://127.0.0.1:8781';
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 try {
  const errors=[];
  for(const width of [320,390,700,768,1024,1440,1920]){
   const p=await b.newPage({viewport:{width,height:860},reducedMotion:'reduce'});
   p.setDefaultTimeout(4000);
   p.on('pageerror',e=>errors.push(e.message));
   await p.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort());
   await p.goto(base+'/');
   await p.evaluate(async()=>{document.querySelectorAll('img').forEach(i=>i.loading='eager');await Promise.all([...document.images].map(i=>i.decode()));await document.fonts.ready});
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   const left=await p.evaluate(()=>['#situations','.spread','#daily-brief','.letters','.author'].map(s=>document.querySelector(s).getBoundingClientRect().left));
   assert.ok(Math.max(...left)-Math.min(...left)<1,JSON.stringify(left));
   assert.equal(await p.locator('.topic').count(),6);
   assert.equal(await p.locator('.brief-row').count(),3);
   assert.equal(await p.locator('.issue').count(),3);
   await p.fill('#home-find','job loss');
   assert.ok(await p.locator('.quick-results a[href="/tools/guides/lost-my-job/"]').isVisible());
   await p.keyboard.press('Escape');
   await p.click('#open-check');
   assert.ok(await p.isVisible('#money-dialog'));
   await p.keyboard.press('Escape');
   assert.equal(await p.evaluate(()=>document.activeElement.id),'open-check');
   if(width<1001)await p.click('.pymenu');
   await p.click('.pylinks a[href="/#newsletters"]');
   await p.waitForURL('**/#newsletters');
   await p.click('.samples summary');
   assert.ok(await p.locator('.issue').first().isVisible());
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await p.click('.samples summary');
   await p.click('#open-check');
   await p.click('[data-checkup-answer="1to3"]');
   await p.click('#checkup-continue');
   await p.waitForURL('**/tools/checkup/');
   assert.match(await p.innerText('#count'),/Question 2 of 14/);
   console.log(width,'layout, navigation, newsletter, search and private checkup handoff passed');
   await p.close();
  }
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
