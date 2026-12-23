/* Only fixed event labels. No account IDs, page addresses, form data or referrers. */
(()=>{
 'use strict';
 const meta=document.currentScript.dataset;
 const store=meta.store,film=store?(store==='family'?'intro-family':null):meta.film;
 const shop='https://app.pymtw.com';
 const site=location.origin;
 if(store?site!==shop:!['https://pymtw.com','https://www.pymtw.com'].includes(site))return;
 const via=store&&/^#via-(home|directory|runway|drawdown|drawdown-guide|reset)(-video)?(-sample)?$/.exec(location.hash);
 if(via){
  history.replaceState(null,'',location.pathname+(via[3]?'#sample':''));
  if(via[3])requestAnimationFrame(()=>document.getElementById('sample')?.scrollIntoView());
 }
 const skip=()=>navigator.globalPrivacyControl||navigator.doNotTrack==='1'||window.doNotTrack==='1';
 if(skip()||new URLSearchParams(location.search).has('demo'))return;
 const memory='pymtw_play_until',events=new Set();
 const until=()=>{
  try{return Number(sessionStorage.getItem(memory))||0}catch{return false}
 };
 let expires=via?.[2]?Date.now()+1800000:until();
 const send=(name,stage)=>{
  const body=name+'|'+stage;
  if(skip()||events.has(body))return;
  events.add(body);
  fetch(shop+'/signals',{method:'POST',mode:'cors',body,credentials:'omit',keepalive:true,referrerPolicy:'no-referrer'}).catch(()=>{});
 };
 const ref=via?.[1]||'direct';
 const stamp=()=>expires>Date.now()?'-video':'';
 const samples=store?Array.from(document.querySelectorAll('a[href^="/tools/"][href$="/#sample"]')).filter(a=>/^\/tools\/(family-binder|bitcoin-household-plan)\/$/.test(a.pathname)):[];
 if(store){
  let last='',active='',visible=false;
  const record=stage=>{
   if(skip()||!active||document.visibilityState!=='visible')return;
   last=active;
   send(active,'view');
   if(stage)send(active,stage);
  };
  const book=document.querySelector('.r-book');
  if(book&&window.IntersectionObserver){
   new IntersectionObserver(([entry])=>{
    visible=entry.intersectionRatio>=.5;
    if(visible)record();
   },{threshold:[0,.5]}).observe(book);
   document.addEventListener('visibilitychange',()=>{if(visible)record()});
  }
  document.addEventListener('pymtw-sample',({detail:{mode,turned,end}})=>{
   if(!['family','bitcoin','bundle'].includes(mode))return;
   active='sample-'+mode;
   if(turned||visible)record(turned?'turn':null);
   if(turned&&end)record('last');
  });
  window.pymtwReport=()=>skip()?undefined:ref+stamp()+(last?'|'+last:'');
 }
 const links=new Map();
 const tag=()=>{
  for(const [a,src] of links)if(a.isConnected)a.hash='via-'+src+stamp()+(a.classList.contains('sample')||a.classList.contains('binder')||src==='reset'?'-sample':'');
  if(via)for(const a of samples)a.hash='via-'+ref+stamp()+'-sample';
 };
 tag();
 const isPlayer=v=>v instanceof HTMLVideoElement&&v.closest('dialog.lesson-player,dialog#intro-player');
 if(film&&film!=='home'){
  document.addEventListener('playing',e=>{
   if(!isPlayer(e.target)||skip())return;
   send(film,'play');
   expires=Date.now()+1800000;
   try{sessionStorage.setItem(memory,String(Date.now()+1800000))}catch{}
   tag();
  },true);
  const progress=e=>{
   const v=e.target;
   if(!isPlayer(v)||!events.has(film+'|play')||!Number.isFinite(v.duration)||!v.duration)return;
   let t=0;const ranges=v.played;
   for(let i=0;i<ranges.length;i++)t+=ranges.end(i)-ranges.start(i);
   if(t>=v.duration*.5)send(film,'half');
   if(t>=v.duration*.90)send(film,'complete');
  };
  for(const event of ['timeupdate','ended','pause'])document.addEventListener(event,progress,true);
 }
 const targets={
  reset:[['#task a','reset']],
  home:[['.plans .plan-link,.plans .sample,.family-line .binder','home']],
  'intro-tools':[['.plans .plan-link,.plans .sample','directory']],
  'emergency-fund-runway':[['.results .next a','runway']],
  'bitcoin-retirement-drawdown':[['.results .next a','drawdown'],['a[data-binder-placement="drawdown-results"]','drawdown-guide']]
 }[film];
 if(!targets||!window.IntersectionObserver)return;
 const observer=new IntersectionObserver(entries=>{
  for(const row of entries)if(row.intersectionRatio>=.5&&document.visibilityState==='visible'&&links.has(row.target)){
    send(links.get(row.target),'seen');observer.unobserve(row.target)
  }
 },{threshold:.5});
 function scan(){
  for(const link of links.keys())if(!link.isConnected){observer.unobserve(link);links.delete(link)}
  for(const [sel,src] of targets)for(const a of document.querySelectorAll(sel)){
   if(links.has(a)||(a.origin!==site&&a.origin!==shop)||!['/tools/family-binder/','/tools/bitcoin-household-plan/'].includes(a.pathname))continue;
   links.set(a,src);observer.observe(a);
   a.addEventListener('click',()=>{tag();send(src,'seen');send(src,'click')});
  }
  tag()
 }
 scan();
 new MutationObserver(scan).observe(document.querySelector('.results')||document.querySelector('main')||document.body,{subtree:true,childList:true});
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')for(const a of links.keys()){observer.unobserve(a);observer.observe(a)}});
})();
