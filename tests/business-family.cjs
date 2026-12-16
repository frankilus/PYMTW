const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:8781';
assert.ok(['127.0.0.1','localhost'].includes(new URL(base).hostname));
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 try {
  const p=await b.newPage({reducedMotion:'reduce'});
  const errors=[],traffic=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('request',r=>traffic.push(r.url()));
  p.setDefaultTimeout(3500);
  await p.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort());
  for(const width of [320,390,768,1001,1131,1366]){
   await p.setViewportSize({width,height:850});
   for(const url of ['/','/tools/','/bitcoin/','/programs.html','/brief/','/about.html','/corporate.html','/business/','/business/job-transition/','/business/calculators/']){ // 2026-12-16: /tools/family-binder/ is a hand-off page since Dec 12 (checked below)
    const res=await p.goto(base+url);
    assert.equal(res.status(),200);
    await p.evaluate(()=>document.fonts.ready);
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),width+url);
    if(width===390){
     await p.click('.pymenu');
     assert.ok(await p.isVisible('#py-links a[href="/business/"]'));
     await p.keyboard.press('Escape');
     assert.ok(await p.isHidden('#py-links'));
    }
   }
   console.log(width,'layout and navigation OK');
  }
  await p.setViewportSize({width:390,height:850});
  await p.goto(base+'/');
  await p.click('.pymenu');await p.click('#py-links a[href="/business/"]');
  await p.waitForURL(base+'/business/');
  await p.click('.pymenu');assert.ok(await p.isVisible('#py-links a[href="/tools/family-binder/"]'));await p.keyboard.press('Escape');
  await p.goto(base+'/');
  for(const [q,key] of [['job loss','lost-my-job'],['family binder','family-binder'],['401(k)','401k'],['workshop','job-transition'],['license','calculators']]){
    await p.fill('#home-find',q);
    assert.ok(await p.locator('.quick-results a[href*="'+key+'"]').count(),q);
  }
  await p.goto(base+'/business/calculators/');
  const w=p.frameLocator('iframe');
  assert.equal(await w.locator('#answer').textContent(),'6 months');
  await p.fill('#brand','Lake Partners');
  await p.selectOption('#tone','navy');
  await w.locator('body[data-color="navy"]').waitFor();
  assert.equal(await w.locator('#org').textContent(),'Lake Partners');
  await w.locator('input').first().fill('25000');
  assert.equal(await w.locator('#answer').textContent(),'10 months');
  await p.selectOption('#type','fees');
  await w.getByText('Investment fees',{exact:true}).waitFor();
  await w.locator('input').last().fill('1');
  assert.equal(await w.locator('#answer').textContent(),'$525');
  await p.selectOption('#type','goal');
  await w.getByText('Savings goal',{exact:true}).waitFor();
  assert.equal(await w.locator('#answer').textContent(),'15 months');
  await w.locator('input').last().fill('0');
  assert.match(await w.locator('#answer').textContent(),/Enter/);
  for(const [path,key] of [['calculators','licensing'],['job-transition','transition']]){
    await p.goto(base+'/business/'+path+'/');
    await p.locator('a.cta').first().click();
    await p.waitForURL('**/corporate.html?offer='+key+'#inquiry');
    assert.equal(await p.inputValue('#co-format'),key);
    await p.fill('#co-email','preview@example.com');
    await p.click('#corp-form button[type=submit]');
    assert.match(await p.innerText('#co-status'),/No message was sent/);
  }
  // 2026-12-16 re-baseline: the household plan and Family Binder builders moved to pymtw-household.vercel.app on Dec 12.
  // pymtw.com keeps hand-off pages that forward first-time visitors (and section anchors such as #sample) there.
  for(const slug of ['bitcoin-household-plan','family-binder']){
    const html=require('node:fs').readFileSync(require('node:path').join(__dirname,'../tools/'+slug+'/index.html'),'utf8');
    assert.ok(html.includes('id="continue"')&&html.includes('href="https://pymtw-household.vercel.app/tools/'+slug+'/"'),slug);
    assert.ok(!/goatcounter|site-analytics|web3forms/.test(html),slug+' stays tracker-free');
    // The destination is stubbed locally (nothing leaves the box); the final URL must keep the #sample anchor.
    const q=await b.newPage();await q.route('**/*',r=>{const u=r.request().url();if(u.startsWith(base+'/'))return r.continue();if(u.startsWith('https://pymtw-household.vercel.app/'))return r.fulfill({status:200,contentType:'text/html',body:'<title>stub</title>'});return r.abort();});
    await q.goto(base+'/tools/'+slug+'/#sample');await q.waitForURL('https://pymtw-household.vercel.app/**');
    assert.equal(q.url(),'https://pymtw-household.vercel.app/tools/'+slug+'/#sample',slug+' forwards #sample');await q.close();
  }
  assert.ok(!traffic.some(u=>u.includes('Linden')||u.includes('web3forms')));
  assert.deepEqual(errors,[]);
  console.log('PASS search, calculator math and branding, both demo inquiries and household hand-offs');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
