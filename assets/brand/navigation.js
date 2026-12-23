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

;(()=>{
 if(document.currentScript?.hasAttribute('data-menu-only')||window.self!==window.top||document.querySelector('pymtw-feedback'))return
 const invitation=()=>{try{return sessionStorage.getItem('pilot-invite')}catch{return null}}
 const key=invitation(), pilot=/^[a-f0-9]{64}$/.test(key)
 const app=location.hostname==='app.pymtw.com'||location.hostname==='pymtw-household.vercel.app'
 const endpoint=app?'':'https://app.pymtw.com'
 const host=document.createElement('pymtw-feedback'),root=host.attachShadow({mode:'open'})
 host.hidden=true
 root.innerHTML=`<link rel="stylesheet" href="/assets/brand/feedback.css?v=103913f3bdcb"><button id="tab" aria-haspopup="dialog">Feedback</button><dialog aria-label="Share feedback"><div id="bar"><strong>Put Your Money to Work</strong><button id="close" aria-label="Close feedback">×</button></div><div id="body">Loading…</div></dialog>`
 const css=root.querySelector('link')
 css.onload=()=>{host.hidden=false}
 const q=s=>root.querySelector(s),dialog=q('dialog')
 let loaded=false,done=false
 const close=()=>dialog.close()
 q('#close').onclick=close
 dialog.addEventListener('close',()=>{if(done)host.remove()})
 dialog.onclick=e=>{if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left)close()}
 // A touch close to the edge of a form can lose its synthetic click on iOS.
 // Handle only a completed tap. Scrolling, pinching and keyboard clicks stay native.
 const tab=q('#tab')
 let touch=null
 tab.addEventListener('touchstart',e=>{
  touch=e.touches.length===1?e.touches[0]:null
 },{passive:true})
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
 q('#tab').onclick=async()=>{
  dialog.showModal()
  if(loaded)return
  try{
   if(pilot){
   const response=await fetch('/try/reply.html')
   if(!response.ok)throw Error()
   q('#body').innerHTML=await response.text()
   }else q('#body').innerHTML=`<form id="reply"><small>Quick feedback</small><h2>Was this page helpful?</h2>
<fieldset><legend>Choose one</legend>
<label><input type="radio" name="rating" value="Yes" required> Yes</label>
<label><input type="radio" name="rating" value="Partly"> Partly</label>
<label><input type="radio" name="rating" value="No"> No</label></fieldset>
<label>What worked or could be better? (optional)<textarea name="message" maxlength="500" rows="4" placeholder="I was trying to…"></textarea></label>
<p class="muted">Only the PYMTW team sees your reply and the page it came from. Leave out personal and financial details. <a href="https://pymtw.com/legal.html#feedback" target="_blank" rel="noopener">How feedback is kept</a></p>
<button>Send feedback →</button><p role="alert"></p></form><section id="message" hidden tabindex="-1"><h2></h2><p></p></section>`
   const form=q('form'),msg=q('#message')
   form.hidden=false;loaded=true
   form.onsubmit=async e=>{
    e.preventDefault()
    const button=form.querySelector('button'),alert=form.querySelector('[role=alert]')
    const data=Object.fromEntries(new FormData(form))
    if(Object.entries(data).some(([k,v])=>['tried','friction','reason','message'].includes(k)&&/@|[$€£]\s*\d|\d(?:[\s.()+-]*\d){6}|\b(?:seed phrase|private key|routing number|password|recovery words)\b/i.test(v))){alert.textContent='Remove contact details, amounts, codes and private information before sending.';return}
    if(pilot&&!data.tried.trim()){alert.textContent='Please add a few words about what you tried.';return}
    button.disabled=true;alert.textContent='Saving…'
    try{
     const page=/^\/[a-zA-Z0-9_./-]{0,120}$/.test(location.pathname)?location.pathname:'/'
     const payload=pilot?{...data,key}:{...data,page}
     const r=await fetch(endpoint+(pilot?'/feedback/submit':'/feedback/visitor'),{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
     if(r.status===429){alert.textContent='Too many replies. Please try again later.';return}
     if(pilot&&r.status===403){alert.textContent='Please reopen your original invitation.';return}
     if(r.status!==409&&(!r.ok||!(await r.json()).saved))throw Error()
     done=true;if(pilot)sessionStorage.removeItem('pilot-invite')
     form.reset();form.hidden=true;msg.hidden=false
     q('#message h2').textContent=r.status===409?'Already received':'Thank you!'
     q('#message p').textContent='Your feedback is saved. You can keep exploring.'
     msg.focus();dialog.scrollTop=0
    }catch{alert.textContent='Couldn’t confirm your reply. Please try again.'}
    finally{button.disabled=false}
   }
  }catch{q('#body').textContent='Please try again or use the form in your invitation.'}
 }
 window.addEventListener('pageshow',()=>{if(pilot&&invitation()!==key)host.remove()})
 document.body.append(host)
})()
