// Full real-time playback test. Use a range-capable local server for WebKit.
// Chrome defaults to 512 Kib/s for the video. Set MEDIA_KIB=0 to test full speed.
const assert = require('node:assert/strict');
const { chromium, webkit } = require('playwright');
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:8793';
assert.ok(['localhost', '127.0.0.1'].includes(new URL(base).hostname));
const safari = process.env.WEBKIT === '1';
const limit = Number(process.env.MEDIA_KIB ?? 64);
async function play(route, duration) {
  const browser = await (safari ? webkit : chromium).launch(safari ? {} : {channel:'chrome'});
  try {
    const page = await browser.newPage({viewport:{width:1440,height:920}});
    const errors = [], media = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('**/*', r => {
      const url = new URL(r.request().url());
      if (url.pathname.endsWith('.mp4')) media.push(url.pathname);
      return url.origin === base ? r.continue() : r.abort();
    });
    await page.goto(base + route, {waitUntil:'domcontentloaded'});
    const video = page.locator('#intro-player video');
    await page.waitForSelector('#watch-intro');
    assert.deepEqual(media, []);
    if (!safari && limit) {
      const cdp = await page.context().newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.emulateNetworkConditions', {
        offline:false, latency:110, downloadThroughput:limit*1024, uploadThroughput:128000
      });
    }
    await video.evaluate(v => {
      window.stalls = 0;
      v.addEventListener('waiting', () => { if (v.currentTime > 0.2) window.stalls++; });
    });
    await page.click('#watch-intro');
    await page.waitForFunction(() => {
      const v = document.querySelector('#intro-player video');
      return v.ended || v.error;
    }, null, {timeout:95000});
    const result = await video.evaluate(v => ({
      time:Math.round(v.currentTime), stalls:window.stalls, ended:v.ended, width:v.videoWidth
    }));
    assert.deepEqual(result, {time:duration,stalls:0,ended:true,width:960});
    assert.ok(media.length && media.every(file => file.endsWith('-web.mp4')));
    assert.deepEqual(errors, []);
    console.log('PASS',route, result);
  } finally {
    await browser.close();
  }
}
// 2026-12-16: /tools/family-binder/ is a hand-off page since Dec 12 (no intro film on pymtw.com).
Promise.all([play('/bitcoin/',35),play('/tools/',35)])
  .catch(e => {console.error(e);process.exitCode=1;});
