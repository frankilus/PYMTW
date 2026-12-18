document.getElementById('choose-path').addEventListener('click',()=>{
 const player=document.getElementById('intro-player');
 player.addEventListener('close',()=>{
   const links=document.querySelector('.step-picker .money-paths');
   links.querySelector('a').focus({preventScroll:true});
   links.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 },{once:true});
 player.close();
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
  e.preventDefault();select(0,false);link.focus({preventScroll:true});d.showModal();d.querySelector('.maya-body').scrollTop=0;
 });
 d.querySelector('.maya-head button').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d)d.close()};
 d.onclose=()=>link.focus({preventScroll:true})
});
