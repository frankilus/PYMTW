document.getElementById('choose-path').addEventListener('click',()=>{
 const player=document.getElementById('intro-player');
 player.addEventListener('close',()=>{
   const links=document.querySelector('.step-picker .money-paths');
   links.querySelector('a').focus({preventScroll:true});
   links.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 },{once:true});
 player.close();
});
