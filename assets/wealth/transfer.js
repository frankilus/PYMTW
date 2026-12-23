// Only the public calculator's short-lived, encrypted illustration can be retrieved.
// The parent needs the one-use key to read it. This frame cannot access the dashboard.
(() => {
  const app='https://app.pymtw.com';
  if (parent===self || parent!==top) return;
  function take(event){
    if(event.origin!==app || event.source!==parent || event.data?.type!=='pymtw:take-example')return;
    const id=event.data.id;
    if(typeof id!=='string'||!/^\d{13}\.[0-9a-f]{24}$/.test(id))return;
    removeEventListener('message',take);
    let data=null;
    try{
      const key='pymtw.build-wealth.one-use.'+id;
      const expires=Number(id.split('.')[0]);
      if(Date.now()<=expires&&expires<=Date.now()+120000)data=localStorage.getItem(key);
      localStorage.removeItem(key);
    }catch{}
    parent.postMessage({type:'pymtw:example',data},app);
  }
  addEventListener('message',take);
})();
