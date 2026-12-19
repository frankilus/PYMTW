(()=>{
 const box=document.querySelector('#checklist'),items=[...box.querySelectorAll('input')],reset=box.querySelector('button'),key='pymtw.bitcoin.basics.v1'
 function update(write){
  const done=items.filter(x=>x.checked).map(x=>x.value)
  box.querySelector('progress').value=done.length
  box.querySelector('output').textContent=done.length===3?'3 of 3 · Complete':done.length+' of 3'
  reset.hidden=!done.length
  if(write)try{
   if(done.length)localStorage.setItem(key,JSON.stringify(done))
   else localStorage.removeItem(key)
   box.querySelector('#memory').textContent=done.length?'Saved in this browser':''
  }catch{box.querySelector('#memory').textContent='Progress is only available on this page.'}
 }
 function load(){
  try{
   const list=JSON.parse(localStorage.getItem(key)||'[]')
   items.forEach(x=>x.checked=Array.isArray(list)&&list.includes(x.value))
   box.querySelector('#memory').textContent=items.some(x=>x.checked)?'Saved in this browser':''
  }catch{}
  update(false)
 }
 box.addEventListener('change',()=>update(true))
 reset.onclick=()=>{items.forEach(x=>x.checked=false);update(true);items[0].focus({preventScroll:true})}
 window.addEventListener('pageshow',load)
 window.addEventListener('storage',e=>{if(e.key===key||!e.key)load()})
 load()
})()
