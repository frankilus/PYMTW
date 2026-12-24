(() => {
  const header = document.querySelector('.pytop');
  if (!header || !header.querySelector('.brand-line')) return;
  const row = header.querySelector('.brand-line');
  const current = location.pathname.replace(/index\.html$/, '');
  header.querySelectorAll('a[href]').forEach(link => {
    if (link.origin === location.origin && link.pathname === current && !link.hash && !link.search) {
      link.setAttribute('aria-current', 'page');
    }
  });
  const menu = header.querySelector('.show-menu');
  const more = header.querySelector('.show-more');
  const narrow = matchMedia('(max-width:895px)');
  if (header.querySelector('#more-links [aria-current=page]')) more.classList.add('current-area');
  menu.classList.add('ready');
  let opened;
  function close(restore = false) {
    const last = opened;
    opened = null;
    row.classList.remove('open');
    [menu,more].forEach(btn => btn.setAttribute('aria-expanded','false'));
    if (last && restore) last.focus();
  }
  [menu,more].forEach(btn => btn.addEventListener('click', event => {
    if (opened === btn) return close(true);
    close();
    opened = btn;
    btn.setAttribute('aria-expanded','true');
    if (btn === menu) {
      row.classList.add('open');
      if (!event.detail) header.querySelector('#py-links a').focus();
    }
  }));
  document.addEventListener('keydown', event => {
    if (opened && event.key === 'Escape') close(true);
  });
  document.addEventListener('click', event => {
    if (!header.contains(event.target) || event.target.closest('a')) close();
  });
  document.addEventListener('focusin', event => {
    if (opened && (!header.contains(event.target) ||
        (opened === more && !more.parentElement.contains(event.target)))) close();
  });
  narrow.addEventListener('change', () => close());
  // A late image must not close a menu the visitor has already opened.
  window.addEventListener('pageshow', event => { if (event.persisted) close(); });
  if (new Date().getFullYear() > 2027) document.querySelectorAll('[data-goal-year]').forEach(el => el.remove());
})();

;(() => {
 if(document.currentScript?.hasAttribute('data-menu-only')||window.self!==window.top||document.querySelector('pymtw-feedback'))return
 // Leave account, calculator and binder data on this page. Only an independent
 // feedback document on the app origin can read the active invitation.
 const app='https://app.pymtw.com'
 const source=app+'/feedback/panel/'
 const host=document.createElement('pymtw-feedback'),root=host.attachShadow({mode:'open'})
 host.hidden=true
 root.innerHTML='<link rel="stylesheet" href="/assets/brand/feedback.css?v=7ea0ed2a3bb0"><button id="tab" type="button" aria-haspopup="dialog">Feedback</button><dialog aria-label="Share feedback"><div id="bar"><strong>Put Your Money to Work</strong><button id="close" type="button" aria-label="Close feedback" autofocus>×</button></div><div id="loading" role="status">Opening feedback…</div><div id="retry" hidden><p>Feedback didn’t load. Your work on this page is safe.</p><button type="button">Try again</button></div></dialog>'
 const q=s=>root.querySelector(s),dialog=q('dialog'),tab=q('#tab')
 q('link').onload=()=>{host.hidden=false}
 let frame,timer
 function removeForm(){
   clearTimeout(timer)
   frame?.remove()
   frame=null
 }
 function load(){
   removeForm()
   q('#loading').hidden=false
   q('#retry').hidden=true
   frame=document.createElement('iframe')
   frame.title='Feedback form'
   frame.hidden=true
   frame.referrerPolicy='no-referrer'
   frame.src=source
   dialog.append(frame)
   timer=setTimeout(()=>{
     removeForm()
     q('#loading').hidden=true
     q('#retry').hidden=false
   },12000)
 }
 function pathOnly(){
   const extra=location.hostname==='stackcost.pymtw.com'?'/stackcost':location.hostname==='loans.pymtw.com'?'/loans':''
   const path=extra+location.pathname
   return /^\/[a-zA-Z0-9_./-]{0,120}$/.test(path)?path:(extra||'/')
 }
 window.addEventListener('message',e=>{
   if(!frame||e.origin!==app||e.source!==frame.contentWindow||!dialog.open)return
   if(e.data==='pymtw-feedback-close'){dialog.close();return}
   if(e.data!=='pymtw-feedback-ready'&&e.data!=='pymtw-comment-ready')return
   clearTimeout(timer)
   q('#loading').hidden=true
   frame.hidden=false
   // General feedback records a page path. The invited form never asks for one.
   if(e.data==='pymtw-comment-ready')frame.contentWindow.postMessage({type:'pymtw-comment-path',path:pathOnly()},app)
 })
 q('#retry button').onclick=load
 q('#close').onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left)dialog.close()}
 dialog.addEventListener('close',()=>{
   if(dialog.open)return
   removeForm()
   tab.focus({preventScroll:true})
 })
 // Keep an iOS tap at the edge distinct from a scroll, pinch or swipe.
 let touch=null
 tab.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true})
 tab.addEventListener('touchcancel',()=>{touch=null})
 tab.addEventListener('touchmove',e=>{
   const point=e.touches[0]
   if(!touch||e.touches.length!==1||Math.hypot(point.clientX-touch.clientX,point.clientY-touch.clientY)>8)touch=null
 },{passive:true})
 tab.addEventListener('touchend',e=>{
   const start=touch,point=e.changedTouches[0]
   touch=null
   if(!start||!e.cancelable||e.touches.length||point.identifier!==start.identifier||dialog.open||
      Math.hypot(point.clientX-start.clientX,point.clientY-start.clientY)>8)return
   e.preventDefault()
   tab.focus({preventScroll:true})
   tab.click()
 },{passive:false})
 tab.onclick=()=>{
   if(dialog.open)return
   dialog.showModal()
   load()
 }
 // Cached pages and tabs opened before an invitation must recheck on every use.
 window.addEventListener('pagehide',()=>{if(dialog.open)dialog.close();removeForm()})
 document.body.append(host)
})()
