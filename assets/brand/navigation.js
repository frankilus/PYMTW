(() => {
  const menu = document.querySelector('.pymenu');
  const topbar = menu.closest('.pytop');
  const setOpen = open => {
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close' : 'Menu';
  };
  menu.classList.add('ready');
  menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!topbar.contains(event.target) || event.target.closest('a')) setOpen(false);
  });
  topbar.addEventListener('focusout', event => {
    if (event.relatedTarget && !topbar.contains(event.relatedTarget)) setOpen(false);
  });
})();

;(()=>{
 if(document.currentScript?.hasAttribute('data-menu-only')||window.self!==window.top||document.querySelector('pymtw-feedback'))return
 const invitation=()=>{try{return sessionStorage.getItem('pilot-invite')}catch{return null}}
 const key=invitation(), pilot=/^[a-f0-9]{64}$/.test(key)
 const app=location.hostname==='app.pymtw.com'||location.hostname==='pymtw-household.vercel.app'
 const endpoint=app?'':'https://app.pymtw.com'
 const host=document.createElement('pymtw-feedback'),root=host.attachShadow({mode:'open'})
 host.hidden=true
 root.innerHTML=`<link rel="stylesheet" href="/assets/brand/feedback.css"><button id="tab" aria-haspopup="dialog">Feedback</button><dialog aria-label="Share feedback"><div id="bar"><strong>Put Your Money to Work</strong><button id="close" aria-label="Close feedback">×</button></div><div id="body">Loading…</div></dialog>`
 const css=root.querySelector('link')
 css.onload=()=>{host.hidden=false}
 const q=s=>root.querySelector(s),dialog=q('dialog')
 let loaded=false,done=false
 const close=()=>dialog.close()
 q('#close').onclick=close
 dialog.addEventListener('close',()=>{if(done)host.remove()})
 dialog.onclick=e=>{if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left)close()}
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
