const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('node:assert/strict');
const base=process.env.PREVIEW_URL||'http://127.0.0.1:8782';
assert.ok(['127.0.0.1','localhost'].includes(new URL(base).hostname));
const data=require('../tools/bitcoin-200-week-moving-average/data/weekly.json');
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});try{
 for(const width of [320,390,768,835,1024,1280,1440]){
 const touch=width===390;
 const p=await b.newPage({viewport:{width,height:845},reducedMotion:'reduce',hasTouch:touch});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.setDefaultTimeout(4500);
 await p.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort());
 await p.goto(base+'/bitcoin/');await p.waitForSelector('[role=slider]');
 await p.evaluate(()=>document.fonts.ready);
 const slider=p.locator('[role=slider]');
 const val=()=>slider.getAttribute('aria-valuetext');
 const latest=await val();
 assert.equal(await p.locator('#price-label').innerText(),'Saved price');
 assert.ok(latest.includes('$'+Math.round(data.latest.price).toLocaleString('en-US')));
 const chartLink=p.locator('a[href="#when-to-buy"]:visible');
 assert.equal(await chartLink.count(),1);
 await chartLink.click();
 if(touch) await slider.tap({position:{x:18,y:20}});
 else await slider.hover({position:{x:18,y:20}});
 assert.notEqual(await val(),latest);
 await slider.press('End');assert.equal(await val(),latest);
 await slider.press('ArrowLeft');assert.notEqual(await val(),latest);
 const selected=await val();
 const oldWidth=await p.locator('#wma-when-spark svg').getAttribute('width');
 await p.setViewportSize({width:width+20,height:845});
 if(width<1200) await p.waitForFunction(old=>document.querySelector('#wma-when-spark svg').getAttribute('width')!==old,oldWidth);
 assert.equal(await val(),selected);
 await p.setViewportSize({width,height:845});
 await p.locator('.explore-more summary').click();
 for(const key of ['protect','evaluate','understand']){
   await p.locator('#'+key).click();
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
 assert.equal(await p.locator('#guided-help .guidance-list a').count(),3);
 if(process.env.AXE_PATH && [390,768,1440].includes(width)){
  await p.addScriptTag({path:process.env.AXE_PATH});
  const v=await p.evaluate(async()=>(await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(x=>[x.id,x.nodes.map(n=>n.target)]));
  assert.deepEqual(v,[],'WCAG checks at '+width);
 }
 if(width===390){
  const urls=await p.locator('a[href^="/"]').evaluateAll(es=>[...new Set(es.map(e=>e.href.split('#')[0]))]);
  for(const u of urls)assert.equal((await p.request.get(u)).status(),200,u);
  console.log('links',urls.length);
  await p.route('https://api.exchange.coinbase.com/**',r=>r.fulfill({json:{price:String(data.latest.price*1.01)}}));
  await p.reload();await p.waitForFunction(()=>document.querySelector('#price-label').textContent==='Live price');
  await p.route('**/data/weekly.json',r=>r.abort());await p.reload();
  await p.waitForSelector('.wma-when-fallback');
  assert.equal(await slider.count(),0);console.log('simulated live and offline fallbacks OK');
 }
 assert.deepEqual(errs,[]);console.log('PASS',width);await p.close();
 }
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
