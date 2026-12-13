// Run with Node + Playwright and Chrome: node scripts/share-cards.cjs
// Add new pages to share-cards.tsv. Dated Daily Brief pages are discovered automatically.
// Static files are intentional: crawlers need neither script execution nor an image service.
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const {pathToFileURL} = require('node:url');
const {createHash} = require('node:crypto');
const assert = require('node:assert/strict');
process.chdir(path.join(__dirname, '..'));
const origin = 'https://pymtw.com';
const scenes = {
  hill: ['assets/home/horizon.webp', 'a sailboat on a mountain lake'],
  sea: ['tools/v7/lighthouse.webp', 'a lighthouse on the coast'],
  bridge: ['assets/bitcoin-home/bridge.webp', 'a suspension bridge at sunrise'],
  home: ['tools/family-binder/cottage.webp', 'a cottage in the hills'],
  book: ['assets/home/book-cover-960.webp', 'the book cover'],
  credit: ['assets/book-covers/credit.png', 'the book cover']
};
const rows = fs.readFileSync('scripts/share-cards.tsv','utf8').trim().split('\n').map(s=>s.split('\t'));
for (const date of fs.readdirSync('brief').filter(s=>/^\d{4}-\d\d-\d\d$/.test(s)).sort().reverse()) {
  const label = new Date(date+'T12:00:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});
  rows.push(['/brief/'+date+'/', 'hill', 'The Daily Brief', label]);
}
const html = `<!doctype html><meta charset="utf-8"><base href="${pathToFileURL(process.cwd()+'/')}">
<style>
@font-face{font-family:Fraunces;src:url(assets/fonts/fraunces-normal.woff2)}
@font-face{font-family:Fraunces;font-style:italic;src:url(assets/fonts/fraunces-italic.woff2)}
body{margin:0;overflow:hidden;background:#fcf1e0;color:#142e26}
#art{position:absolute;right:0;bottom:0;height:73%;mask-image:linear-gradient(transparent,#000 43%)}
.hill{background:#fbf4e8}
.hill #art{height:auto;width:100%;bottom:-92px;mask-image:linear-gradient(transparent 5%,#000 48%)}
.bridge #art{height:70%}
.home #art{height:72%}
#brand{position:relative;display:flex;justify-content:center;align-items:center;gap:12px;font:700 32px Arial;letter-spacing:.05em;color:#202925;margin:53px 0 32px}
#brand img{width:47px}
h1{position:relative;margin:0;font:90px/1.02 Fraunces,Georgia,serif;letter-spacing:-.048em;text-align:center}
span,em{display:block;white-space:nowrap;width:max-content;margin:auto}
em{color:#20523f}
#book{display:none}
.cover #art{height:100%;mask-image:linear-gradient(to right,transparent 25%,#000 80%)}
.cover #book{display:block;position:absolute;top:107px;left:50%;transform:translateX(-50%);height:477px;box-shadow:1px 3px 5px #27180040,12px 23px 36px #20160055}
.cover #brand{margin-top:32px}
.cover h1{display:none}
</style><img id="art"><img id="book"><div id="brand"><img src="assets/brand/pymtw-icon.svg">PYMTW</div><h1><span></span><em></em></h1>`;
const esc = s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
// A page and its preview image get the same stable version. The canonical
// and og:url stay clean. Run with --links-only after replacing existing JPEGs.
const revision = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex').slice(0,10);
function updateLinks(src,route,filename) {
  const guide=src.includes('id="sh-x"'), chart=src.includes('id="wm-copy"');
  const app=route.slice(1)+'app.js';
  const result=route.startsWith('/tools/') && fs.existsSync(app) &&
    /PT\.shareButton|share:\s*\[/.test(fs.readFileSync(app,'utf8'));
  if(!guide && !chart && !result) return src;
  const suffix='?v='+revision(filename);
  src=src.replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]+"/g,
    (_,prefix)=>prefix+origin+'/'+filename+suffix+'"');
  if(guide) {
    const link=encodeURIComponent(origin+route+suffix);
    src=src.replace(/(id="sh-x"[^>]*href="https:\/\/x\.com\/intent\/post\?[^"]*&amp;url=)[^"]+"/,
      (_,prefix)=>prefix+link+'"');
    assert(src.includes('url='+link+'"'),route);
  }
  if(result || chart) src=src.replace(/src="\.\.\/tools\.js(?:\?[^"]*)?"/,
    'src="../tools.js?v='+revision('tools/tools.js')+'"');
  if(chart) src=src.replace(/src="app\.js(?:\?[^"]*)?"/,'src="app.js?v='+revision(app)+'"');
  return src;
}
function update(route,scene,first,last,filename) {
  const file=route.slice(1)+(route.endsWith('/')?'index.html':'');
  const src=fs.readFileSync(file,'utf8');
  const end=src.indexOf('</head>');
  assert(end>0 && !src.slice(0,end).includes('noindex'),file);
  let head=src.slice(0,end);
  const fields={};
  const pattern=/<meta (?:property|name)="((?:twitter|og):[^"]+)" content="([^"]*)"\s*\/?>/g;
  for (const [,k,v] of head.matchAll(pattern)) fields[k]=v;
  const title=fields['og:title']||head.match(/<title>([^<]+)<\/title>/)[1];
  const desc=fields['og:description']||head.match(/<meta name="description" content="([^"]+)"/)[1];
  const img=origin+'/'+filename;
  const alt=esc('PYMTW — '+first+' '+last+' · '+scenes[scene][1]);
  const data={
    'og:type':fields['og:type']||(route.startsWith('/brief/20')?'article':'website'),
    'og:site_name':fields['og:site_name']||'PYMTW',
    'og:url':origin+route,'og:title':title,'og:description':desc,
    'og:image':img,'og:image:type':'image/jpeg','og:image:width':'1200','og:image:height':'630','og:image:alt':alt,
    'twitter:card':'summary_large_image','twitter:title':fields['twitter:title']||title,
    'twitter:description':fields['twitter:description']||desc,'twitter:image':img,'twitter:image:alt':alt
  };
  // Preserve existing tag positions and all non-social head markup.
  const tag=(k,v)=>'<meta '+(k.startsWith('og:')?'property':'name')+'="'+k+'" content="'+v+'">';
  head=head.replace(pattern,(all,k)=>Object.hasOwn(data,k)?tag(k,data[k]):all);
  const extra=Object.keys(data).filter(k=>!Object.hasOwn(fields,k)).map(k=>tag(k,data[k]));
  if(extra.length)head=head.trimEnd()+'\n'+extra.join('\n')+'\n';
  return [file,updateLinks(head+src.slice(end),route,filename)];
}
(async()=>{
  const out='assets/og/scenes';
  const imagePath=route=>out+'/'+(route.slice(1).replace(/(\.html|\/)$/,'').replaceAll('/','-')||'home')+'.jpg';
  if(process.argv.includes('--links-only')) {
    for(const [route] of rows) {
      const file=route.slice(1)+(route.endsWith('/')?'index.html':'');
      const src=fs.readFileSync(file,'utf8');
      const updated=updateLinks(src,route,imagePath(route));
      if(src!==updated) fs.writeFileSync(file,updated);
    }
    return;
  }
  const {chromium} = require('playwright');
  fs.mkdirSync(out,{recursive:true});
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'pymtw-share-'));
  const temp=path.join(dir,'layout.html');
  fs.writeFileSync(temp,html);
  const browser=await chromium.launch({channel:'chrome'});
  const changes=new Map(), names=new Set();
  try{
    const page=await browser.newPage({viewport:{width:1200,height:630}});
    await page.goto(pathToFileURL(temp).href);
    for (const [route,scene,first,last] of rows) {
      const filename=imagePath(route);
      assert(!names.has(filename),filename);
      names.add(filename);
      const metrics=await page.evaluate(async({scene,first,last,scenes})=>{
        const q=s=>document.querySelector(s);
        const cover=['book','credit'].includes(scene);
        document.body.className=cover?'cover':scene;
        q('#art').src=scenes[cover?'hill':scene][0];
        if(cover) q('#book').src=scenes[scene][0];
        q('span').textContent=first;
        q('em').textContent=last;
        const h=q('h1');
        h.style.fontSize='90px';
        await Promise.all([...document.images].filter(img=>img.src).map(img=>img.decode()));
        await document.fonts.ready;
        if([...document.fonts].some(f=>f.status!=='loaded'))throw Error('Missing font');
        if(cover){ q('#brand').style.marginTop='32px'; return [90,0]; }
        const width=Math.max(q('span').offsetWidth,q('em').offsetWidth);
        const size=Math.min(90,Math.floor(558*90/width));
        h.style.fontSize=size+'px';
        q('#brand').style.marginTop=(53+(90-size)*0.7)+'px';
        return [size, h.getBoundingClientRect().bottom];
      },{scene,first,last,scenes});
      assert(metrics[0]>=47 && metrics[1]<=475,route+' '+metrics);
      if(metrics[0]<63) console.log(route, metrics);
      const jpg=await page.screenshot({type:'jpeg',quality:88});
      assert(jpg.length<300000);
      fs.writeFileSync(filename,jpg);
      changes.set(...update(route,scene,first,last,filename));
    }
    for(const [f,content] of changes)fs.writeFileSync(f,content);
    console.log(changes.size+' previews generated');
  } finally {
    await browser.close();
    fs.unlinkSync(temp);fs.rmdirSync(dir);
  }
})().catch(err=>{console.error(err);process.exitCode=1});
