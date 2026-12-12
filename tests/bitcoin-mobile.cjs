// Mobile tap, slow start and failure states. Only use local media.
const assert = require('node:assert/strict');
const {chromium,webkit,devices} = require('playwright');
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:8782';
assert.ok(['127.0.0.1','localhost'].includes(new URL(base).hostname));
(async()=>{
 const safari = process.env.WEBKIT==='1';
 const browser = await (safari?webkit:chromium).launch(safari?{}:{channel:'chrome'});
 try {
  for(const mode of ['play','blocked','stalled','error']){
   const p = await browser.newPage({...devices['iPhone 13'],reducedMotion:'reduce'});
   p.setDefaultTimeout(10500);
   let hits=0;
   if(mode==='blocked')await p.addInitScript(()=>{
    HTMLMediaElement.prototype.play=()=>Promise.reject(new DOMException('Test','NotAllowedError'));
   });
   await p.route('**/*',async r=>{
    const url=r.request().url();
    if(!url.startsWith(base+'/'))return r.abort();
    if(url.includes('.mp4')){
     hits++;
     if(mode==='error')return r.fulfill({status:404,body:''});
     if(mode==='stalled')return;
    }
    return r.continue();
   });
   await p.goto(base+'/bitcoin/');
   assert.equal(hits,0);
   const start=Date.now();
   await p.tap('#watch-intro');
   const video=p.locator('#intro-player video');
   assert.match(await video.getAttribute('src'),/intro-mobile\.mp4/);
   if(mode==='play'){
    await p.waitForFunction(()=>document.querySelector('video').currentTime>.15);
    console.log('Playback advancing after',Date.now()-start,'ms');
    assert.ok(await p.isHidden('.film-status'));
    await video.evaluate(v=>{v.pause();v.currentTime=14.5;v.textTracks[0].mode='showing'});
    await p.waitForFunction(()=>document.querySelector('video').textTracks[0].activeCues?.length);
    assert.match(await video.evaluate(v=>v.textTracks[0].activeCues[0].text),/price/);
   }else{
    await p.waitForSelector('.film-direct');
    const direct=new URL(await p.getAttribute('.film-direct','href'),base);
    assert.equal(direct.origin,base);
    assert.equal(direct.pathname,mode==='error'?'/assets/bitcoin-home/intro.mp4':'/assets/bitcoin-home/intro-mobile.mp4');
    if(mode==='error')assert.ok(await p.isVisible('#intro-transcript'));
   }
   await p.tap('#close-film');
   await p.waitForSelector('#intro-player',{state:'hidden'});
   await p.close();
   console.log('PASS',safari?'WebKit':'Chrome',mode);
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
