const assert=require('node:assert/strict'),{chromium}=require('playwright');
const base=process.env.PREVIEW_URL||"http://127.0.0.1:8782";
assert.ok(["127.0.0.1","localhost"].includes(new URL(base).hostname));
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});try{
 for(const [width,height] of [[1440,940],[390,844],[320,710],[768,820],[844,390],[1001,880]]){
 const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce'});p.setDefaultTimeout(6000);
 let errors=[],media=[];
 p.on('pageerror',e=>errors.push(String(e)));
 await p.route('**/*',r=>{const u=r.request().url();if(new URL(u).pathname.endsWith('.mp4'))media.push(u);return u.startsWith(base+'/')?r.continue():r.abort()});
 await p.goto(base+'/bitcoin/');await p.evaluate(()=>document.fonts.ready);
 assert.equal(media.length,0);
 await p.click('#watch-intro');
 await p.waitForFunction(()=>document.querySelector('video').currentTime>.36);
 const v=p.locator('video');
 assert.ok(media.length>0);
 assert.equal(new URL(media[0]).pathname.endsWith('-mobile.mp4'),width<=800);
 assert.ok(await v.evaluate(el=>el.playsInline && !!el.poster));
 assert.equal(await v.evaluate(el=>Math.round(el.duration)),35);
 await v.evaluate(el=>{el.pause();el.textTracks[0].mode='showing';el.currentTime=10;});
 await p.waitForFunction(()=>document.querySelector('video').textTracks[0]?.activeCues?.length>0);
 assert.match(await v.evaluate(el=>el.textTracks[0].activeCues[0].text),/Computers/);
 await p.waitForFunction(()=>!document.querySelector('video').seeking);
 await p.locator('#intro-player summary').click();
 assert.ok(await p.isVisible('#intro-transcript'));
 await p.keyboard.press('Escape');await p.waitForSelector('#intro-player',{state:'hidden'});
 assert.equal(await v.evaluate(el=>el.paused),true);
 await p.click('#watch-intro');await p.waitForFunction(()=>document.querySelector('video').currentTime>10.05);
 await p.click('#close-film');await p.waitForFunction(()=>document.querySelector('video').paused);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 assert.deepEqual(errors,[]);console.log('play, seek, captions, transcript, close, resume pass',width);await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
