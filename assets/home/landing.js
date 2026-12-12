(() => {
  const trigger = document.getElementById('open-check');
  const dialog = document.getElementById('money-dialog');
  if (!dialog.showModal) return;
  trigger.setAttribute('aria-haspopup','dialog');
  trigger.addEventListener('click', e => {
    if (e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    dialog.showModal();
  });
  dialog.querySelector('.dialog-head button').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{
    if(e.target===dialog) {
      const b=dialog.getBoundingClientRect();
      if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();
    }
  });
})();
