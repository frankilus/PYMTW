/* Page counts, a local visit date and fixed event names only.
   Never inspect forms, calculator output, search text, URL queries or fragments. */
(function () {
  'use strict';
  if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl) return;
  // These tools must never load third-party code, access browser storage here or report inputs.
  const isolated=['/tools/paycheck-decoder/','/tools/explain-my-401k/','/tools/bitcoin-tax-lot-cleanup/'];
  if(document.currentScript?.hasAttribute('data-page-count-only')||isolated.includes(location.pathname)){
    if(!isolated.includes(location.pathname)||!['pymtw.com','www.pymtw.com'].includes(location.hostname))return;
    const count=new Image();
    count.referrerPolicy='no-referrer';
    count.src='https://pymtw.goatcounter.com/count?p='+encodeURIComponent(location.pathname);
    return;
  }
  function countVisit() {
    if (document.visibilityState !== 'visible' || !['pymtw.com','www.pymtw.com'].includes(location.hostname)) return;
    try {
      const key='pymtw.lastVisitUTC',today=new Date().toISOString().slice(0,10);
      const previous=localStorage.getItem(key);
      if (previous===today) return;
      localStorage.setItem(key,today);
      const stage=previous && previous<today ? 'return_browser' : 'new_browser';
      fetch('https://app.pymtw.com/signals',{
        method:'POST',body:'traffic|'+stage,credentials:'omit',referrerPolicy:'no-referrer',keepalive:true
      }).catch(()=>{});
    } catch (_) { /* No local storage, no repeat-visit estimate. */ }
  }
  countVisit();
  window.addEventListener('pageshow',countVisit);
  document.addEventListener('visibilitychange',countVisit);
  const counter = window.goatcounter = window.goatcounter || {};
  const pagePath = location.pathname;
  counter.path = function () { return pagePath; };
  counter.referrer = function () { return ''; };
  counter.title = document.title;
  counter.allow_local = false;
  // The provider also includes location.search in its default payload. Disable
  // automatic sending until that field has been explicitly removed.
  counter.no_onload = true;
  counter.no_events = true;
  function load() {
    if (document.querySelector('script[data-goatcounter]')) return;
    const script = document.createElement('script');
    script.src = 'https://gc.zgo.at/count.js';
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.dataset.goatcounter = 'https://pymtw.goatcounter.com/count';
    script.onload = function () {
      if (typeof counter.get_data !== 'function') { counter.count = function () {}; return; }
      const getData = counter.get_data;
      counter.get_data = function (vars) {
        const data = getData(vars);
        delete data.q;
        data.r = '';
        if (typeof data.p === 'string') data.p = data.p.split(/[?#]/)[0];
        return data;
      };
      counter.count();
    };
    document.head.appendChild(script);
  }
  if ('requestIdleCallback' in window) requestIdleCallback(load, {timeout: 2000});
  else setTimeout(load, 1000);
  document.addEventListener('click', function (event) {
    const link = event.target.closest('a[href]');
    if (!link || typeof counter.count !== 'function') return;
    let url;
    try { url = new URL(link.href); } catch (_) { return; }
    let name;
    if (['amzn.to', 'a.co', 'amazon.com', 'www.amazon.com'].includes(url.hostname)) name = 'amazon-click';
    else if (url.hostname === 'pymtwtools.beehiiv.com') name = 'money-newsletter-click';
    else if (url.hostname === 'pymtw.beehiiv.com') name = 'bitcoin-newsletter-click';
    if (name) {
      try { counter.count({path: 'event' + pagePath + '/' + name, title: name, event: true, referrer: ''}); } catch (_) {}
    }
  });
})();
