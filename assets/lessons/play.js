(() => {
 const link=document.querySelector('[data-lesson]');
 if(!link||!window.HTMLDialogElement)return;
 const dialog=document.createElement('dialog');
 dialog.className='lesson-player';
 dialog.setAttribute('aria-label','Video walkthrough');
 dialog.innerHTML='<div class="lesson-head"><span>PYMTW &nbsp; / &nbsp; How to use this tool</span><button type="button" aria-label="Close walkthrough" autofocus>×</button></div><video controls playsinline preload="none"></video><div class="lesson-foot"><a>Open video</a><details><summary>Transcript</summary><p></p></details></div>';
 const video=dialog.querySelector('video'),panel=dialog.querySelector('details');
 document.body.append(dialog);
 dialog.querySelector('a').href=link.href;
 dialog.querySelector('button').onclick=()=>dialog.close();
 dialog.addEventListener('click',e=>{const r=dialog.getBoundingClientRect();if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close()});
 dialog.addEventListener('close',()=>{if(dialog.open)return;video.pause();video.removeAttribute('src');video.replaceChildren();video.load();panel.open=false;link.focus({preventScroll:true})});
 link.addEventListener('click',e=>{
  if(e.metaKey||e.altKey||e.shiftKey||e.ctrlKey)return;
  e.preventDefault();
  const src=link.href.replace(/\.mp4(?:\?.*)?$/,'');
  video.poster=src+'.jpg';
  video.src=link.href;
  const track=document.createElement('track');track.kind='captions';track.src=src+'.vtt';track.srclang='en';track.label='English';video.append(track);
  panel.querySelector('p').textContent=link.dataset.transcript;
  dialog.showModal();
  video.play().catch(()=>{});
 });
})();
