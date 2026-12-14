(() => {
  const tasks = [
    ['Money Checkup','Find your starting point','Take the two-minute checkup. Pick one item from your results that you want to tackle this week.','Write down your first priority somewhere private.','checkup','start'],
    ['Paycheck Decoder','Follow your paycheck','Use a recent pay stub to compare gross pay with take-home pay. Find the largest deduction.','Flag any unfamiliar deduction to ask payroll about.','paycheck-decoder','career'],
    ['Subscription Leak Finder','Look for quiet renewals','List your recurring charges and compare their annual costs. Pick one you would sign up for again and one you might skip.','Set a reminder before the next renewal.','subscription-leak-finder','start'],
    ['Emergency Fund Runway','Count your months of breathing room','Compare savings with your essential monthly expenses. Try again with a higher grocery or housing bill.','Note which expense changed your runway the most.','emergency-fund-runway','home'],
    ['Fee X-Ray','See what fees add up to','Compare two expense ratios over the same time period. Use example numbers if you don’t have a fund statement handy.','Find the expense ratio on a fund fact sheet.','fee-x-ray','start'],
    ['Money Timeline','Put a date on one goal','Choose one savings goal. Move the monthly contribution slider and see how the finish date changes.','Choose a date to check your progress.','money-timeline','home'],
    ['Family Binder','Leave a starting point for someone else','Turn through the fictional binder. Think of one person who would need to know where your important documents are kept.','Tell that person where to find the folder. Keep passwords and private keys out of it.','family-binder/#sample','binder']
  ];
  const fromCheckup = location.hash === '#from-checkup';
  if (fromCheckup) tasks[0][2] = 'You’ve taken the checkup. Choose one thing from your results to work on this week.';
  const $ = id => document.getElementById(id);
  const key = 'pymtw-reset-v1';
  const done = new Set();
  const save = $('save');
  function unavailable(){
    save.checked = false;
    $('notice').textContent = 'Browser storage is unavailable. Changes will only last while this page stays open.';
  }
  try {
    const previous = JSON.parse(localStorage.getItem(key));
    if(Array.isArray(previous)){
      save.checked = true;
      previous.filter(n => Number.isInteger(n) && n>=1 && n<=7).forEach(n=>done.add(n));
    }
  } catch { unavailable(); }
  function persist(){
    if(!save.checked) return;
    try {localStorage.setItem(key,JSON.stringify([...done]));} catch {unavailable();}
  }
  save.onchange = () => {
    if(save.checked) return persist();
    try {localStorage.removeItem(key);}
    catch { $('notice').textContent='Could not remove saved days. Clear site data in browser settings.'; }
  };
  const remaining = () => [1,2,3,4,5,6,7].filter(n=>!done.has(n));
  const requested = Number(location.hash.slice(5));
  let day = /^#day-[1-7]$/.test(location.hash) ? requested : remaining()[0] || 8;
  function render(focus=true){
    $('status').textContent = done.size+' of 7 days complete';
    document.querySelector('progress').value = done.size;
    $('clear').hidden = !done.size;
    $('calendar').hidden = done.size===7;
    $('days').innerHTML = tasks.map(([name],i)=>{
      const n=i+1;
      return '<button aria-label="Day '+n+', '+name+(done.has(n)?', complete':'')+'" '+(n===day?'aria-current="step"':'')+'><span>'+(done.has(n)?'✓':n)+'</span>'+name+'</button>';
    }).join('');
    [...$('days').children].forEach((button,i)=>button.onclick=()=>{day=i+1;render();});
    if(day===8){
      $('task').innerHTML='<div class="award"><span class="label">PYMTW · Certificate of completion</span><h2 id="title">7-Day Money Reset</h2><p>All seven tasks complete. Here’s your follow-up plan.</p><ol>'+tasks.map(([name,,,action])=>'<li><b>'+name+'</b> · '+action+'</li>').join('')+'</ol><button id="print">Print summary &amp; certificate</button> <a href="/tools/family-binder/">Explore the Family Binder →</a></div>';
      $('print').onclick=()=>window.print();
    } else {
      const [name,title,description,action,path,art]=tasks[day-1];
      const src=day===7?'/tools/family-binder/cottage-small.webp':'/tools/v7/guides/'+art+'-small.webp';
      $('task').innerHTML='<div class="copy"><span class="label">Day 0'+day+' · '+name+'</span><h2 id="title">'+title+'</h2><p>'+description+'</p><p class="action">'+action+'</p>'+
        (day===7?'<p class="fine">The sample is free. The full binder is an optional paid product.</p>':'')+
        '<div class="actions"><a target="_blank" rel="noopener" href="/tools/'+path+(day===7?'':'/')+'">'+(day===7?'Look inside the binder':'Open '+name)+' ↗</a><button id="finish">'+(done.has(day)?'Undo completion':'Mark day done ✓')+'</button></div></div><img alt="" src="'+src+'">';
      if (fromCheckup && day === 1) $('task').querySelector('.actions a').remove();
      $('finish').onclick=()=>{
        if(done.has(day))done.delete(day);
        else {done.add(day);day=remaining().find(n=>n>day)||remaining()[0]||8;}
        persist();render();
      };
      if(done.size===7){
        const back=document.createElement('button');
        back.textContent='View certificate';
        back.onclick=()=>{day=8;render();};
        document.querySelector('.actions').append(back);
      }
    }
    if(focus){
      history.replaceState(null,'',location.pathname+location.search);
      $('task').focus({preventScroll:true});
      $('days').scrollIntoView({block:'nearest'});
      if($('task').getBoundingClientRect().bottom>innerHeight) $('days').scrollIntoView({block:'start'});
    }
  }
  $('clear').onclick=()=>{
    if(!confirm('Clear your completed days and restart the reset?'))return;
    done.clear();persist();day=1;render();
  };
  $('calendar').onclick=()=>{
    const now=new Date();
    const stamp=now.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
    const pad=n=>String(n).padStart(2,'0');
    const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//PYMTW//Money Reset//EN'];
    remaining().forEach((n,i)=>{
      const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i+1);
      const date=d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate());
      lines.push('BEGIN:VEVENT','UID:reset-'+date+'-'+n+'@pymtw.com','DTSTAMP:'+stamp,'DTSTART:'+date+'T090000','DTEND:'+date+'T091500','SUMMARY:Money Reset Day '+n+' - '+tasks[n-1][0],'URL:'+location.origin+location.pathname+'#day-'+n,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Your Money Reset','TRIGGER:PT0S','END:VALARM','END:VEVENT');
    });
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([[...lines,'END:VCALENDAR',''].join('\r\n')],{type:'text/calendar'}));
    a.download='PYMTW-Money-Reset.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    $('notice').textContent='Import the calendar file once to add your reminders. Changes here won’t update imported events.';
  };
  render(false);
})();
