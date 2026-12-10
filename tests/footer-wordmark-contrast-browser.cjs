// The /tools/ footer wordmark (PYMTW + tagline) must stay readable on the dark green footer.
// The shared brand CSS sets dark span colors, so the tools footer has to override the spans, not just the link.
const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const base=process.env.PREVIEW_URL||'http://127.0.0.1:8771';
const lum=c=>{const [r,g,b]=c.match(/\d+(\.\d+)?/g).slice(0,3).map(Number).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
const ratio=(a,b)=>{const [x,y]=[lum(a),lum(b)].sort((m,n)=>n-m);return (x+.05)/(y+.05)};
(async()=>{const browser=await chromium.launch({channel:'chrome',headless:true});try{
 const p=await browser.newPage();await p.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
 for(const width of [390,1280]){await p.setViewportSize({width,height:900});await p.goto(base+'/tools/');
  const bg=await p.evaluate(()=>getComputedStyle(document.querySelector('.simple-footer')).backgroundColor);
  for(const sel of ['.pymtw-brand-name','.pymtw-brand-tagline']){
   const fg=await p.evaluate(s=>{const e=document.querySelector('.simple-footer .footer-logo '+s);const cs=getComputedStyle(e);return cs.webkitTextFillColor||cs.color},sel);
   assert.ok(ratio(fg,bg)>=4.5,sel+' contrast '+ratio(fg,bg).toFixed(2)+' ('+fg+' on '+bg+') at '+width);
  }
 }
 console.log('footer wordmark contrast ok');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
