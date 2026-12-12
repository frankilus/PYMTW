// Search the same local catalog as Money Tools. No query is saved or sent.
(() => {
  const box = document.querySelector('.quick-find');
  const field = box.querySelector('input');
  const panel = box.querySelector('.quick-results');
  const links = panel.querySelector('div');
  const fold = s => s.toLowerCase().replace(/401\s*\(?k\)?/g,'401k').replace(/[^a-z0-9]+/g,' ').trim();
  const pages = [
    ['Work with Frank','/programs.html','private help consultation booking one on one bitcoin'],
    ['For Business','/business/','business services employers organizations financial wellness'],
    ['Employee workshops','/business/job-transition/','corporate business transition outplacement employer seminar webinar speaking'],
    ['License calculators','/business/calculators/','license licensing embed calculators white label advisor business'],
    ['Bitcoin for Couples & Families','/programs.html#couples-families','couples bitcoin household consultation partner spouse family'],
    ['Learn about Bitcoin','/bitcoin/','bitcoin btc beginner buying crypto security'],
    ['The Daily Brief','/brief/','news today'],
    ['The Long Game newsletter','/#newsletters','subscribe email'],
    ['About Frank','/about.html','contact sponsor sponsorship'],
    ...[...(window.PT_CATS||[]).flatMap(c=>c.tools.filter(t=>t.live)),...(window.PT_GUIDES||[])].map(t=>[t.name,'/tools/'+t.slug+'/',t.kw.join(' ')+' '+t.desc])
  ];
  function show(){
    const words = fold(field.value).split(' ').filter(w=>w&&!/^(i|my|the|how|what|for|a|to|can|do|is|of)$/.test(w));
    const score = (t,w)=>fold(t).split(' ').some(s=>s.startsWith(w)||(w.length>3&&w.endsWith('s')&&s.startsWith(w.slice(0,-1))));
    const results = words.length ? pages.map(([title,url,kw])=>{
      const pts=words.map(w=>score(title,w)?3:score(kw,w)?1:0);
      return {title,url,points:pts.includes(0)?0:pts.reduce((a,b)=>a+b,0)};
    }).filter(r=>r.points).sort((a,b)=>b.points-a.points).slice(0,5) : [];
    panel.hidden=false;
    panel.querySelector('p').textContent = results.length?'Top matches':words.length?'No match. Try a shorter topic or browse all tools.':'Popular starting points';
    links.replaceChildren();
    if(!words.length) results.push({title:'2-minute money checkup',url:'/tools/checkup/'},{title:'Life guides',url:'/tools/#guides'},{title:'Family Financial Binder',url:'/tools/family-binder/'});
    for(const {title,url} of [...results,{title:'All money tools',url:'/tools/#tool-topics'}]){
      const a=document.createElement('a');a.href=url;a.textContent=title;links.append(a);
    }
  }
  box.hidden=false;
  box.addEventListener('click', event=>{if(event.target.closest('a'))panel.hidden=true});
  box.querySelector('button').onclick=()=>{show();links.firstChild.focus()};
  field.oninput=()=>field.value.trim()?show():panel.hidden=true;
  box.addEventListener('keydown',e=>{
    if(e.key==='Escape'){panel.hidden=true;field.focus()}
    if(e.target===field && (e.key==='Enter'||e.key==='ArrowDown')){e.preventDefault();show();links.firstChild.focus()}
    if(e.target.tagName==='A' && e.key.startsWith('Arrow')){
      e.preventDefault();
      if(e.key==='ArrowDown')(e.target.nextElementSibling||e.target).focus();
      if(e.key==='ArrowUp')(e.target.previousElementSibling||field).focus();
    }
  });
  document.addEventListener('click',e=>{if(!box.contains(e.target)||e.target.closest('a'))panel.hidden=true});
  box.addEventListener('focusout',e=>{if(e.relatedTarget&&!box.contains(e.relatedTarget))panel.hidden=true});
})();
