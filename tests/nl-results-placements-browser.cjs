// Long Game newsletter link in the RESULTS of the drawdown planner and the severance runway calculator (2026-12-02):
// the existing results card carries data-nl-placement, so tools.js counts event/<page>/nl-click with the placement as
// the title, and event/<page>/nl-success-shown once, only after results appear and the link is on screen. No second
// subscribe block is added (each page already shows one card under results). Explain My 401(k) stays tracker-free
// (strict CSP, no tools.js or analytics), so it keeps its existing results card with no placement tracking.
// 375 and 1280: no overflow, 44px tap target, axe clean on the card.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const base=process.env.PREVIEW_URL||'http://127.0.0.1:8796',root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pages=[['bitcoin-retirement-drawdown','drawdown-results'],['severance-runway','severance-runway-results']];
for(const [slug,pl] of pages){const s=read('tools/'+slug+'/index.html');
 assert.equal((s.match(/data-nl-placement=/g)||[]).length,1,slug);
 assert.equal((s.match(/class="result-newsletter"/g)||[]).length,1,slug+' one newsletter card only');
 assert.ok(s.includes('<a data-nl-placement="'+pl+'" href="https://pymtw.beehiiv.com/subscribe" target="_blank" rel="noopener">'),slug);
 assert.ok(s.includes('../tools.js')&&s.includes('/assets/site-analytics.js'),slug);}
const k=read('tools/explain-my-401k/index.html');assert.ok(!/tools\.js|goatcounter|site-analytics|data-nl-placement/.test(k),'401k page stays tracker-free');
assert.ok(k.includes('class="result-newsletter"')&&k.includes('https://pymtw.beehiiv.com/subscribe'));
const tj=read('tools/tools.js');assert.ok(tj.includes("PT.track('nl-click', a.getAttribute('data-nl-placement') || 'Newsletter link clicked')"));
assert.ok(tj.includes("PT.track('nl-success-shown', en.target.getAttribute('data-nl-placement'))"));
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});try{
for(const width of [375,1280]){const c=await b.newContext({reducedMotion:'reduce'}),p=await c.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/net::ERR_FAILED/.test(m.text()))errors.push(m.text());});
 await c.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort());
 await c.addInitScript(()=>{window.__events=[];window.goatcounter={count:o=>window.__events.push(o.path+'|'+o.title)};});
 await p.setViewportSize({width,height:900});
 for(const [slug,pl] of pages){
  if(slug==='severance-runway'){await p.goto(base+'/tools/severance-runway/');await p.waitForTimeout(300);
   let ev=await p.evaluate(()=>window.__events);assert.ok(!ev.some(e=>e.includes('nl-success-shown')),'not shown before results '+ev);
   assert.equal(await p.locator('.result-newsletter a').isVisible(),false);
   for(let i=0;i<5&&!(await p.locator('#results.show').count());i++){await p.locator('.step.active [data-next], [data-next]:visible').first().click();await p.waitForTimeout(150);}}
  else await p.goto(base+'/tools/'+slug+'/?demo=1');
  await p.locator('#results.show').waitFor();
  const a=p.locator('.result-newsletter a');await a.scrollIntoViewIfNeeded();await p.waitForTimeout(400);
  assert.ok(await a.isVisible());assert.ok((await a.boundingBox()).height>=43.5,'tap '+slug+' '+width);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'overflow '+slug+' '+width);
  await a.evaluate(el=>el.addEventListener('click',e=>e.preventDefault()));await a.click();await p.waitForTimeout(100);
  const ev=await p.evaluate(()=>window.__events);
  assert.equal(ev.filter(e=>e==='event/'+slug+'/nl-success-shown|'+pl).length,1,ev.join());
  assert.ok(ev.includes('event/'+slug+'/nl-click|'+pl),ev.join());
  if(process.env.AXE_PATH){await p.addScriptTag({path:process.env.AXE_PATH});const v=await p.evaluate(async()=>(await axe.run('.result-newsletter')).violations.map(x=>x.id));assert.deepEqual(v,[],slug);}
 }
 assert.deepEqual(errors,[]);await c.close();}
console.log('ok');}finally{await b.close();}})().catch(e=>{console.error(e);process.exit(1);});
