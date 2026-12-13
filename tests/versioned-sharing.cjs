// Capture native-share and clipboard payloads locally. Never post or contact X.
const {chromium, webkit, devices}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs'), {createHash}=require('node:crypto');
const base=process.env.PREVIEW_URL || 'http://127.0.0.1:8793';
assert(['localhost','127.0.0.1'].includes(new URL(base).hostname));
const pages=fs.readFileSync('scripts/share-cards.tsv','utf8').trim().split('\n').map(l=>l.split('\t')[0])
  .filter(route=>route.startsWith('/tools/') && /scenes\/[^"]+\.jpg\?v=/.test(fs.readFileSync('.'+route+'index.html','utf8')));
async function check(engine) {
  const b=await engine.launch(engine===chromium?{channel:'chrome'}:{});
  try {
    const p=await b.newPage(engine===webkit?devices['iPhone 13']:{viewport:{width:1280,height:875}});
    p.setDefaultTimeout(9000);
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    await p.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort());
    await p.addInitScript(()=>{
      Object.defineProperty(navigator,'share',{value:async data=>{window.shared=data.url}});
      Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.copied=text}}});
    });
    let guides=0, results=0, charts=0;
    for(const route of pages) {
      const jpg='assets/og/scenes/'+route.slice(1,-1).replaceAll('/','-')+'.jpg';
      const version=createHash('sha256').update(fs.readFileSync(jpg)).digest('hex').slice(0,10);
      const clean='https://pymtw.com'+route, expected=clean+'?v='+version;
      await p.goto(base+route+'?v=prior&private=do-not-forward#secret',{waitUntil:'domcontentloaded'});
      assert.equal(await p.locator('link[rel=canonical]').getAttribute('href'),clean);
      assert.equal(await p.locator('meta[property="og:url"]').getAttribute('content'),clean);
      if(await p.locator('#wm-copy').count()) {
        await p.click('#wm-copy');charts++;
      } else {
        const guide=!!await p.locator('#sh-native').count();
        if(guide) guides++;
        else {
          // Exercise the production result component with fictional summary values.
          await p.evaluate(slug=>{
            const host=document.createElement('div');
            host.id='test-result';document.body.prepend(host);
            PT.shareButton(host,slug,{count:2,covered:3,months:4,first:'retirement target',year:2050,cost:100,date:'June',gainPct:0.2,card:'cash back',winner:'Roth'});
          },route.split('/')[2]);results++;
        }
        const x=await p.locator(guide?'#sh-x':'#test-result [data-x]').getAttribute('href');
        const intent=new URL(x);
        assert.equal(intent.searchParams.get('url'),expected,route);
        assert(intent.searchParams.get('text'));
        await p.click(guide?'#sh-native':'#test-result [data-share]');
        await p.waitForFunction(()=>window.shared);
        assert.equal(await p.evaluate(()=>window.shared),expected,route);
        await p.click(guide?'#sh-copy':'#test-result [data-copy]');
      }
      await p.waitForFunction(()=>window.copied);
      const text=await p.evaluate(()=>window.copied);
      assert.equal(text.split(/\s+/).pop(),expected,route);
      assert(!text.includes('do-not-forward') && !text.includes('#secret'));
    }
    assert.deepEqual(errors,[]);
    assert.deepEqual([guides,results,charts],[6,12,1]);
    console.log(engine.name(), 'PASS',guides,'guides,',results,'result controls,',charts,'chart citation');
  } finally { await b.close() }
}
Promise.all([check(chromium),check(webkit)]).catch(e=>{console.error(e);process.exitCode=1});
