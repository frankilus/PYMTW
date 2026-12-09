// Binder offer placement on the /tools/ homepage (2026-12-09): the featured Household Plan card's "Start your plan" link
// carries data-binder-placement="tools-home-feature", and tools/v7/home.js counts a click as event/tools/binder-click
// with the placement as the title (same shape as tools.js on tool pages). Nothing typed is recorded, and Do Not Track /
// Global Privacy Control mean no call at all. 375 and 1280: exactly one call, no horizontal overflow, axe clean.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('node:assert/strict');
const base=process.env.PREVIEW_URL||'http://127.0.0.1:8790';
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});try{
for(const width of [375,1280])for(const gpc of [false,true]){
 const c=await b.newContext({reducedMotion:'reduce',viewport:{width,height:900}}),p=await c.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/net::ERR_FAILED|Failed to load resource/.test(m.text()))errors.push(m.text());});
 await c.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort());
 await c.addInitScript(g=>{window.__events=[];const stub={count:o=>window.__events.push(o)};
  Object.defineProperty(window,'goatcounter',{configurable:true,get:()=>stub,set:v=>{if(v&&typeof v==='object')for(const k in v)if(k!=='count')stub[k]=v[k];}});
  if(g)Object.defineProperty(Navigator.prototype,'globalPrivacyControl',{configurable:true,get:()=>true});},gpc);
 await p.goto(base+'/tools/');
 const link=p.locator('#household-plan a.plan-feature-link');await link.waitFor();
 assert.equal(await link.getAttribute('data-binder-placement'),'tools-home-feature');
 assert.equal(await p.locator('a[data-binder-placement]').count(),1);
 await p.waitForFunction(()=>[...document.scripts].some(s=>/v7\/home\.js/.test(s.src)));await p.waitForLoadState('load');
 await p.evaluate(()=>document.querySelector('#household-plan a.plan-feature-link').addEventListener('click',e=>e.preventDefault()));
 await link.click();
 const ev=await p.evaluate(()=>window.__events.filter(o=>/binder-click/.test(o.path)));
 if(gpc)assert.deepEqual(ev,[],'no call with GPC '+width);
 else{assert.equal(ev.length,1,JSON.stringify(ev));assert.equal(ev[0].path,'event/tools/binder-click');assert.equal(ev[0].title,'tools-home-feature');assert.equal(ev[0].event,true);
  assert.deepEqual(Object.keys(ev[0]).sort(),['event','path','referrer','title']);}
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'overflow '+width);
 if(process.env.AXE_PATH&&!gpc){await p.addScriptTag({path:process.env.AXE_PATH});const v=await p.evaluate(async()=>(await axe.run('#household-plan')).violations.map(x=>x.id));assert.deepEqual(v,[],'axe '+width);}
 assert.deepEqual(errors,[]);await c.close();}
console.log('ok');}finally{await b.close();}})().catch(e=>{console.error(e);process.exit(1);});
