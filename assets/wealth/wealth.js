(() => {
  'use strict';
  const $ = q => document.querySelector(q);
  const all = q => [...document.querySelectorAll(q)];
  const money = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
  const dollars = cents => money.format(cents/100);
  const narrow = matchMedia('(max-width:740px)');
  const chapters = all('.lesson');
  const list = all('.chapters a');
  const guide = $('.guide-layout');
  const turns = $('.turns');
  const back = $('.before'), next = $('.next');
  const topic = hash => chapters.findIndex(el => '#'+el.id===hash);
  const destinations = ['#guide','#example','#bitcoin'];
  let current = 0;

  function moveTo(el,focus=true) {
    if(focus){
      const heading=el.querySelector('h2')||el;
      if(!heading.hasAttribute('tabindex')) heading.tabIndex=-1;
      heading.focus({preventScroll:true});
    }
    el.scrollIntoView({block:'start',behavior:'instant'});
  }
  function showLesson(index) {
    current = index;
    chapters.forEach((el,i)=>{
      el.hidden=i!==index;
      if(i===index)list[i].setAttribute('aria-current','location');
      else list[i].removeAttribute('aria-current');
    });
    back.hidden=index===0;
    back.href=index>0?list[index-1].hash:'#guide';
    back.querySelector('span').textContent=index>0?'Previous':'All questions';
    next.href=index===chapters.length-1?'#example':list[index+1].hash;
    next.querySelector('span').textContent=index===chapters.length-1?'Try the example':'Next question';
  }
  function navigate(hash,scroll=true,focus=true) {
    const index=topic(hash);
    if(index>=0){
      guide.classList.add('show-lesson');
      showLesson(index);
      if(scroll) {
        if(focus)chapters[index].focus({preventScroll:true});
        const top=$('#guide').getBoundingClientRect().top;
        if(narrow.matches || Math.abs(top-$('.pytop').offsetHeight)>5)moveTo($('#guide'),false);
      }
    } else if(hash==='#guide'||!hash) {
      guide.classList.remove('show-lesson');
      if(narrow.matches)list.forEach(a=>a.removeAttribute('aria-current'));
      else showLesson(current);
      if(scroll&&hash){
        moveTo($('#guide'),false);
        if(focus)list[current].focus({preventScroll:true});
      }
    } else if(destinations.includes(hash) && scroll) {
      moveTo($(hash),focus);
    }
  }
  showLesson(Math.max(0,topic(location.hash)));
  turns.hidden=false;
  document.body.classList.add('has-js');
  navigate(location.hash,false);
  document.querySelector('main').addEventListener('click',ev=>{
    const link=ev.target.closest('a[href^="#"]');
    if(!link||ev.defaultPrevented||ev.button!==0||ev.ctrlKey||ev.shiftKey||ev.altKey||ev.metaKey)return;
    const hash=link.hash;
    if(!destinations.includes(hash)&&topic(hash)<0)return;
    ev.preventDefault();
    if(location.hash!==hash)history.pushState(null,'',hash);
    navigate(hash);
  });
  window.addEventListener('hashchange',()=>navigate(location.hash));
  window.addEventListener('pageshow',event=>{
    if(event.persisted)return;
    if(topic(location.hash)>=0||destinations.includes(location.hash)){
      // Fonts and the mobile question index can change deep-link positions at first paint.
      document.fonts.ready.then(()=>requestAnimationFrame(()=>navigate(location.hash,true,false)));
    }
  });
  narrow.addEventListener('change',()=>{
    if(!narrow.matches)showLesson(current);
    else if(!guide.classList.contains('show-lesson'))list.forEach(a=>a.removeAttribute('aria-current'));
  });
  all('.answers').forEach(group=>{
    group.addEventListener('click',e=>{
      const choice=e.target.closest('button[data-response]');
      if(!choice)return;
      for(const btn of group.children)btn.setAttribute('aria-pressed',String(btn===choice));
      const answer=group.closest('.try-case').querySelector('.response');
      answer.textContent=choice.dataset.response;
      if(answer.getBoundingClientRect().bottom>innerHeight-18)answer.scrollIntoView({block:'center'});
    });
  });

  const film=$('#maya-video'),video=film.querySelector('video');
  $('#wealth-film').addEventListener('click',ev=>{
    if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey||typeof film.showModal!=='function')return;
    ev.preventDefault();
    film.showModal();
    if(!video.hasAttribute('src'))video.src=ev.currentTarget.href;
    if(video.ended)video.currentTime=0;
    video.play().catch(()=>{ /* Native controls and the direct MP4 link remain available. */ });
  });
  $('#dismiss-maya').onclick=()=>film.close();
  film.addEventListener('click',ev=>{
    if(ev.target!==film)return;
    const box=film.getBoundingClientRect();
    if(ev.clientX<box.left||ev.clientX>box.right||ev.clientY<box.top||ev.clientY>box.bottom)film.close();
  });
  film.addEventListener('close',()=>{video.pause();film.querySelector('details').open=false});
  window.addEventListener('pagehide',()=>video.pause());

  // Use the same end-of-month model, annual rate options and inflation convention as Grow my money.
  const amount=$('#monthly'),ranger=$('#choose-amount'),years=$('#years'),rate=$('#rate');
  const svg=$('#curves'),scrub=$('#inspect');
  const apply=$('#apply-model');
  const baseLink=apply.getAttribute('href');
  const layer=$('#report');
  const empty=$('#empty-report');
  const loss=$('#loss');
  const px=x=>x.toFixed(2);
  const text=(selector,value)=>$(selector).textContent=value;
  const howLong=y=>y+' '+(y===1?'year':'years');
  let data,scenario,selectedYear,width,height,previousRate=5;
  const point=(i,k)=>data.points[i][k];
  const x=i=>width*i/scenario.years;
  const y=value=>height-7-(height-19)*value/Math.max(1,data.total,data.value);

  function paint(){
    if(!scenario||!scenario.cash)return;
    width=svg.clientWidth;
    height=svg.clientHeight;
    if(width<1||height<1)return;
    svg.setAttribute('viewBox','0 0 '+width+' '+height);
    const series=k=>data.points.map((pair,i)=>(i?'L':'M')+px(x(i))+' '+px(y(pair[k]))).join(' ');
    const line=series(1),base=series(0),floor=px(y(0));
    let html='<defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#388264" stop-opacity=".24"/><stop offset="1" stop-color="#388264" stop-opacity=".025"/></linearGradient></defs>';
    for(let j=0;j<4;j++){
      const r=px(y(Math.max(data.value,data.total)*j/3));
      html+='<path d="M0 '+r+'H'+width+'" stroke="#dce4d7" stroke-width="1" '+(j?'stroke-dasharray="3 5"':'')+'/>';
    }
    html+='<path d="'+line+'V'+floor+'H0Z" fill="url(#wash)"/>';
    html+='<path d="'+line+'" stroke="#1a674f" stroke-width="3.2" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';
    html+='<path d="'+base+'" stroke="#a35726" stroke-width="2" stroke-dasharray="5 5" fill="none" stroke-linecap="round"/>';
    html+='<g id="marker"><path stroke="#526b5a" stroke-dasharray="2 3" d="M0 5V'+floor+'"/><circle id="deposit-pin" r="4.4" fill="#a35726" stroke="#fffefb" stroke-width="1.6"/><circle id="total-pin" r="5.7" fill="#1a674f" stroke="#fffefb" stroke-width="2"/></g>';
    svg.innerHTML=html;
    pin();
  }
  function pin(){
    if(!$('#marker')||!scenario||!data)return;
    $('#marker').setAttribute('transform','translate('+px(x(selectedYear))+' 0)');
    $('#deposit-pin').setAttribute('cy',px(y(point(selectedYear,0))));
    $('#total-pin').setAttribute('cy',px(y(point(selectedYear,1))));
  }
  function inspect(i,announce=false) {
    if(!scenario||!scenario.cash)return;
    selectedYear=Math.min(scenario.years,Math.max(0,Math.round(i)));
    const [paid,balance]=data.points[selectedYear];
    const change=balance-paid;
    const adjusted=selectedYear===scenario.years?data.real:Math.round(balance/Math.pow(1.03,selectedYear));
    const label='Year '+selectedYear;
    scrub.value=selectedYear;
    const phrase=label+', balance '+dollars(balance)+', deposits '+dollars(paid)+', '+(change<0?'loss ':'growth ')+dollars(Math.abs(change))+'.';
    scrub.setAttribute('aria-valuetext',phrase);
    text('#when','Balance · '+label+' of '+scenario.years);
    text('#balance',dollars(balance));
    text('#deposits',dollars(paid));
    text('#diff-word',change<0?'Loss':'Growth');
    text('#difference',dollars(Math.abs(change)));
    const real=document.createElement('strong');
    real.textContent=dollars(adjusted);
    $('#purchasing').replaceChildren(...(selectedYear?['If prices rise 3% a year, that’s about ',real,' in today’s dollars.']:['Start with $0. The first deposit arrives at the end of month one.']));
    if(announce)text('#read-plot',phrase+' '+$('#purchasing').textContent);
    pin();
  }

  function update(announce=true) {
    const input=amount.value.trim().replace(/^\$\s*/,'');
    const valid=/^(?:\d{1,4}|1,000)$/.test(input)&&Number(input.replace(',',''))<=1000;
    const cash=valid?Number(input.replace(',',''))*100:0;
    amount.setAttribute('aria-invalid',String(!valid));
    text('#amount-note',valid?'':'Enter a whole dollar amount from $0 to $1,000.');
    text('#example-dollars',valid?dollars(cash):'a little');
    layer.hidden=!cash;
    empty.hidden=!!cash;
    apply.hidden=!valid;
    if(cash) {
      apply.href=baseLink;
      apply.querySelector('span').textContent='Try this in my plan';
    }else if(valid){
      apply.href='https://app.pymtw.com/dashboard/bills.html?via=wealth&topic=example';
      apply.querySelector('span').textContent='Check my next payday';
    }
    if(valid){
      ranger.value=cash/100;
      ranger.setAttribute('aria-valuetext',dollars(cash)+' a month');
    }
    if(Number(rate.value)!==-5)previousRate=Number(rate.value);
    text('#loss',Number(rate.value)===-5?'Go back to '+previousRate+'% a year':'Try a loss of 5% a year');
    if(!cash){
      data=scenario=null;
      empty.textContent=valid?'No room this month? A $0 month is okay. Start with the bills due before your next paycheck.':'Choose a monthly amount to see the example.';
      return;
    }
    scenario={kind:'future',cash,years:Number(years.value),rate:Number(rate.value),deadline:'2000-12',saved:0,target:0,redirect:true};
    data=growthEstimate(scenario,'2000-01');
    scrub.max=scenario.years;
    text('#middle',howLong(scenario.years/2));
    text('#end',howLong(scenario.years));
    inspect(scenario.years,announce);
    paint();
  }
  amount.oninput=()=>update();
  amount.addEventListener('change',()=>{if(amount.getAttribute('aria-invalid')==='false')amount.value=ranger.value});
  ranger.oninput=()=>{amount.value=ranger.value;update()};
  years.onchange=rate.onchange=()=>update();
  loss.onclick=()=>{rate.value=Number(rate.value)===-5?previousRate:-5;update()};
  $('#defaults').onclick=()=>{amount.value='50';years.value='20';rate.value='5';update()};
  scrub.oninput=()=>inspect(Number(scrub.value));
  const pointAt=ev=>{
    if(!scenario)return;
    const box=svg.getBoundingClientRect();
    const i=Math.round(scenario.years*(ev.clientX-box.left)/box.width);
    if(i!==selectedYear)inspect(i);
  };
  scrub.addEventListener('pointermove',ev=>{if(ev.buttons||(ev.pointerType==='mouse'&&matchMedia('(any-hover:hover)').matches&&(ev.movementX||ev.movementY)))pointAt(ev)});
  scrub.addEventListener('pointerdown',pointAt);
  scrub.addEventListener('pointerleave',ev=>{
    if(ev.pointerType==='mouse'&&!scrub.matches(':focus-visible')&&scenario)inspect(scenario.years);
  });
  if(matchMedia('(pointer:coarse)').matches||narrow.matches)text('#chart-tip','Touch the chart to explore each year.');
  // A short-lived, device-only copy lets the calculator open in the member subdomain.
  // Some mobile browsers partition sessionStorage by the top-level origin.
  const prefix='pymtw.build-wealth.one-use.';
  function purgeExpired(){
    try{
      for (const k of Object.keys(localStorage)){
        if (!k.startsWith(prefix)) continue;
        const expires=Number(k.slice(prefix.length).split('.')[0]);
        if(!Number.isFinite(expires)||Date.now()>expires)localStorage.removeItem(k);
      }
    }catch{}
  }
  purgeExpired();
  window.addEventListener('pageshow',purgeExpired);
  const hex=bytes=>Array.from(bytes,n=>n.toString(16).padStart(2,'0')).join('');
  let opening=false;
  window.addEventListener('pageshow',()=>{opening=false});
  apply.addEventListener('click',async event=>{
    if(!scenario||!scenario.cash||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button!==0)return;
    event.preventDefault();
    if(opening)return;
    opening=true;
    const {cash,years,rate}=scenario;
    const created=Date.now(), example={cash,years,rate,created};
    const dest=new URL(apply.href);
    try{
      sessionStorage.setItem('pymtw.build-wealth.back',JSON.stringify(example));
      history.replaceState({...history.state,example:{cash,years,rate}},'', '#example');
    }catch{}
    try{
      // The browser holds only ciphertext on disk. The one-use key travels in a
      // fragment (never a request or referrer) and is removed on arrival.
      const material=crypto.getRandomValues(new Uint8Array(32));
      const iv=crypto.getRandomValues(new Uint8Array(12));
      const key=await crypto.subtle.importKey('raw',material,'AES-GCM',false,['encrypt']);
      const bytes=new TextEncoder().encode(JSON.stringify(example));
      const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,bytes);
      const id=(created+120000)+'.'+hex(iv);
      localStorage.setItem(prefix+id,hex(new Uint8Array(data)));
      dest.hash='model.'+id+'.'+hex(material);
    }catch{ /* With storage disabled, open the empty exercise with a short explanation. */ }
    location.assign(dest.href);
  });

  if('ResizeObserver' in window)new ResizeObserver(paint).observe(svg);
  else window.addEventListener('resize',paint);
  // A trip through the full exercise should leave the visitor's earlier example intact.
  if(location.hash==='#example'){
    let prior=history.state?.example;
    const returning=new URLSearchParams(location.search).get('resume')==='illustration';
    if(returning)history.replaceState(history.state,'',location.pathname+'#example');
    try{
      const key='pymtw.build-wealth.back',raw=sessionStorage.getItem(key);
      sessionStorage.removeItem(key);
      const saved=raw&&JSON.parse(raw);
      if(returning&&saved&&Number.isFinite(saved.created)&&Date.now()>=saved.created&&Date.now()-saved.created<900000)prior=saved;
    }catch{}
    if(prior&&Number.isInteger(prior.cash)&&prior.cash>0&&prior.cash<=100000&&prior.cash%100===0&&
       [...years.options].some(o=>Number(o.value)===prior.years)&&[...rate.options].some(o=>Number(o.value)===prior.rate)){
      amount.value=prior.cash/100;years.value=prior.years;rate.value=prior.rate;
    }
  }
  update(false);
})();
