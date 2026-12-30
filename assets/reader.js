/* Progressive enhancement for the existing newsletter link. No trackers or embedded third-party scripts. */
(() => {
  'use strict';
  if (!window.fetch || !window.AbortController) return;
  document.querySelectorAll('a[data-long-game]').forEach((fallback,i)=>{
    const source=fallback.dataset.longGame;
    if(!['home','tools','guides','brief'].includes(source))return;
    const id='long-game-'+i;
    const form=document.createElement('form');
    form.className='py-read';
    form.setAttribute('aria-label','Subscribe to The Long Game');
    form.method='post';
    form.innerHTML='<label for="'+id+'">Email address</label>'+
      '<div class="py-read-row"><input id="'+id+'" type="email" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false" aria-describedby="'+id+'-details '+id+'-status" placeholder="you@example.com" maxlength="254" required>'+
      '<button type="submit">Subscribe free</button></div>'+
      '<small id="'+id+'-details">Occasional offers. Unsubscribe anytime. <a href="/legal.html#privacy">Privacy</a></small>'+
      '<div role="status" aria-live="polite" aria-atomic="true" id="'+id+'-status"></div>';
    const field=form.querySelector('input'),button=form.querySelector('button'),status=form.querySelector('[role="status"]');
    const error=(text,bad=false,other=false)=>{
      status.textContent=text;
      if(bad){field.setAttribute('aria-invalid','true');field.focus()}
      if(other){
        const link=document.createElement('a');
        link.href=fallback.href;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Open the newsletter signup ↗';
        status.append(' ',link);
      }
    };
    field.addEventListener('input',()=>{field.removeAttribute('aria-invalid');status.replaceChildren()});
    form.addEventListener('submit',async(e)=>{
      e.preventDefault();
      if(button.disabled)return;
      const email=field.value.trim();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return error('Enter a complete email address.',true);
      field.disabled=button.disabled=true;button.textContent='Submitting…';
      status.replaceChildren();
      const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),15000);
      try{
        const response=await fetch('https://app.pymtw.com/letters/request',{
          method:'POST',credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json'},
          body:JSON.stringify({email,source,newsletter:true}),signal:ctrl.signal});
        if(!response.ok)throw Error(String(response.status));
        if((await response.json()).newsletter!=='requested')throw Error('offline');
        form.reset();
        field.value='';
        form.classList.add('py-read-complete');
        status.innerHTML='<strong>Check your inbox.</strong> If you’re new, look for a confirmation link. Already subscribed? You’re all set.';
        status.tabIndex=-1;status.focus({preventScroll:true});
      }catch(err){
        field.disabled=button.disabled=false;button.textContent='Subscribe free';
        if(err.message==='429')error('Please wait before trying again. Check your inbox first.');
        else if(err.message==='400')error('Check the email address and try again.',true);
        else error('We couldn’t confirm your request. Try again later or use the direct link.',false,true);
      }finally{clearTimeout(timer)}
    });
    // No field name, storage, query parameters, or event payload containing an address.
    fallback.replaceWith(form);
  });
})();
