document.getElementById('choose-path').addEventListener('click',()=>{
 document.getElementById('intro-player').close();
 location.assign('https://app.pymtw.com/dashboard/start.html');
});
;document.querySelectorAll('a[aria-controls="maya-plan"],a[aria-controls="dashboard-demo"]').forEach(link=>{
 const d=document.getElementById(link.getAttribute('aria-controls'));
 if(!d?.showModal||!link)return;
 const tabs=[...d.querySelectorAll('[role=tab]')];
 function select(index,focus=true){
  tabs.forEach((tab,i)=>{
   const active=i===index,panel=document.getElementById(tab.getAttribute('aria-controls'));
   tab.tabIndex=active?0:-1;
   tab.setAttribute('aria-selected',String(active));
   panel.hidden=!active;
   if(active)panel.scrollTop=0;
  });
  if(focus)tabs[index].focus({preventScroll:true});
 }
 tabs.forEach((tab,i)=>{
  tab.onclick=()=>select(i);
  tab.onkeydown=e=>{
   const n=tabs.length;
   const index={ArrowRight:(i+1)%n,ArrowLeft:(i+n-1)%n,Home:0,End:n-1}[e.key];
   if(Number.isInteger(index)){e.preventDefault();select(index)}
  };
 });
 d.querySelectorAll('[data-next]').forEach(btn=>btn.onclick=()=>select(Number(btn.dataset.next)));
 link.addEventListener('click',e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();const index=Number(link.dataset.tab)||0;
  if(d.id==='dashboard-demo'){
   const a=d.querySelector('.maya-foot a');
   a.href=index===1?'https://app.pymtw.com/dashboard/goals.html':'https://app.pymtw.com/dashboard/start.html';
   a.textContent=index===1?'Choose my 2027 goals →':'Build my free plan →';
   d.querySelectorAll('details').forEach(detail=>detail.open=false);
  }
  select(index,false);link.focus({preventScroll:true});d.onclose=()=>link.focus({preventScroll:true});d.showModal();d.querySelectorAll('.maya-body')[index].scrollTop=0;
 });
 d.querySelector('.maya-head button').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d)d.close()};
});
