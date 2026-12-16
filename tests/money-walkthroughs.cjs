const assert=require('node:assert/strict'),{chromium}=require('playwright');
const base=process.env.PREVIEW_URL||'http://127.0.0.1:8782';
assert.ok(['127.0.0.1','localhost'].includes(new URL(base).hostname));
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});try{
 for(const [slug,duration] of [['tools',35]]){ // 2026-12-16: /tools/family-binder/ became a hand-off page (Dec 12); its film lives on pymtw-household.vercel.app
 for(const [width,height] of [[1440,910],[390,844],[320,730],[768,820],[844,390],[1001,880]]){
 const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce'});p.setDefaultTimeout(6500);
 let errors=[],media=[];
 p.on('pageerror',e=>errors.push(String(e)));
 await p.route('**/*',r=>{const u=r.request().url();if(new URL(u).pathname.endsWith('.mp4'))media.push(u);return u.startsWith(base+'/')?r.continue():r.abort()});
 await p.goto(base+'/'+slug+'/');await p.evaluate(()=>document.fonts.ready);
 assert.equal(media.length,0);
 if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+slug.replace('/','-')+width+'.png'});
 await p.click('#watch-intro');
 await p.waitForFunction(()=>document.querySelector('video').currentTime>.2);
 const v=p.locator('video');
 assert.ok(media.length>0);
 assert.equal(new URL(media[0]).pathname.endsWith('-mobile.mp4'),width<=800);
 assert.ok(await v.evaluate(el=>el.playsInline && !!el.poster));
 assert.equal(await v.evaluate(el=>Math.round(el.duration)),duration);
 await v.evaluate(el=>{el.pause();el.textTracks[0].mode='showing';el.currentTime=2;});
 await p.waitForFunction(()=>document.querySelector('video').textTracks[0]?.activeCues?.length>0);
 assert.match(await v.evaluate(el=>el.textTracks[0].activeCues[0].text),duration===35?/question/:/household/);
 await p.locator('#intro-player summary').click();
 assert.ok(await p.isVisible('#intro-transcript'));
 await p.keyboard.press('Escape');await p.waitForSelector('#intro-player',{state:'hidden'});
 assert.equal(await v.evaluate(el=>el.paused),true);
 await p.click('#watch-intro');await p.waitForFunction(()=>document.querySelector('video').currentTime>2.05);
 await p.click('#close-film');await p.waitForFunction(()=>document.querySelector('video').paused);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 assert.deepEqual(errors,[]);console.log('PASS',slug,width);await p.close();
 }
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
