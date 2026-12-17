// Served only at the original pymtw.com Bitcoin plan URL during migration.
// The existing editable draft can be downloaded locally. Only a purchase reference goes to verification.
(() => {
  const el=id=>document.getElementById(id);
  const section = location.hash === '#sample-title' ? '#sample' : location.hash;
  if (/^#via-(home|directory|runway|drawdown|drawdown-guide|reset)(-video)?(-sample)?$/.test(section) || ['#sample', '#restore', '#options'].includes(section)) el('continue').hash=section;
  let previous, draft;
  try {
    previous=JSON.parse(localStorage.getItem('pymtw-hhp-unlock-v1')||'null');
    draft=localStorage.getItem('pymtw-hhp-v1');
  } catch { el('storage').hidden=false; }
  const args=new URLSearchParams(location.search);
  const receipt=(args.get('unlock')==='1' && args.get('session_id')) || previous?.session;
  if(args.has('session_id'))history.replaceState(null,'',location.pathname);
  if(draft){
    el('download').hidden=false;
    el('save').onclick=()=>{
      const link=document.createElement('a');
      link.download='bitcoin-household-plan-answers.json';
      link.href=URL.createObjectURL(new Blob([draft],{type:'application/json'}));
      document.body.append(link);link.click();link.remove();
      setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    };
  }
  if(/^cs_live_[A-Za-z0-9]{12,200}$/.test(receipt)){
    el('existing').hidden=false;
    el('purchase').value=receipt;
  } else if(!draft&&!previous&&!args.has('restore')&&!args.has('unlock')&&el('storage').hidden){
    location.replace(el('continue').href);
    return;
  }
  document.documentElement.classList.add('restore');
})();
