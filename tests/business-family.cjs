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
   for(const url of ['/','/tools/','/bitcoin/','/programs.html','/brief/','/about.html','/corporate.html','/business/','/business/job-transition/','/business/calculators/','/tools/family-binder/']){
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
  await p.click('.pymenu');await p.click('#py-links a[href="/tools/family-binder/"]');
  await p.waitForURL(base+'/tools/family-binder/');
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
  await p.goto(base+'/tools/bitcoin-household-plan/');
  await p.click('#flow-menu summary');
  await p.locator('#step-list button').last().click();
  assert.ok(await p.isVisible('.family-help a[href="/programs.html#couples-families"]'));
  await p.goto(base+'/tools/family-binder/');
  await p.click('#sample');
  if(process.env.PROOF)await p.pdf({path:process.env.PROOF,format:'Letter'});
  await p.click('#edit');await p.click('#begin');
  const first=p.locator('#fields textarea').first();
  assert.equal(await first.inputValue(),'');
  await first.fill('123456789');assert.equal(await first.inputValue(),'');
  await first.fill('Linden household');
  await p.click('#intro');
  await p.locator('.chapters button').nth(1).click();
  assert.equal(await p.innerText('#stepTitle'),'Monthly bills');
  await p.selectOption('#sectionPicker','0');
  assert.equal(await first.inputValue(),'Linden household');
  await p.click('#intro');await p.click('#sample');
  assert.doesNotMatch(await p.innerText('#output'),/Linden household/);
  await p.click('#fromSample');
  assert.equal(await first.inputValue(),'Linden household');
  for(let i=0;i<5;i++)await p.click('#next');
  await p.locator('input[type=checkbox]').first().check();await p.click('#next');
  assert.match(await p.innerText('#output'),/Linden household/);
  await p.click('#print');await p.click('#cancel');
  await p.click('#print');await p.click('#simulate');
  assert.equal(await p.innerText('#print'),'Print or save PDF');
  assert.match(await p.innerText('#output'),/\[x\]/);
  assert.equal(await p.evaluate(()=>localStorage.length+sessionStorage.length),0);
  p.once('dialog',d=>d.accept());await p.click('#erase');await p.click('#begin');
  assert.equal(await first.inputValue(),'');
  assert.ok(!traffic.some(u=>u.includes('Linden')||u.includes('web3forms')));
  assert.deepEqual(errors,[]);
  console.log('PASS search, calculator math and branding, private draft, review, erase, both demo inquiries and household session link');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
