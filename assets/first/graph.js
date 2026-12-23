// The same six fictional snapshots as the guest dashboard. No personal data is read.
(() => {
  const sample = document.querySelector('.sample');
  const months = ['Jul','Aug','Sep','Oct','Nov','Dec'];
  const full = ['July','August','September','October','November','December'];
  const data = { worth:[20264,21286,21138,22930,23750,24620], btc:[12,14,16,18,20,22] };
  const byId = name => document.getElementById(name);
  const tabs = Array.from(sample.querySelectorAll('[data-series]'));
  let series = 'worth', current = 5, pinned = 5;
  const format = value => series === 'worth' ? '$' + value.toLocaleString('en-US') : (value / 1000).toFixed(3) + ' BTC';
  const points = months.map((label,i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'month';
    b.textContent = label;
    b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') read(i) });
    b.addEventListener('focus', () => { pinned = i; read(i) });
    b.addEventListener('click', () => { pinned = i; read(i) });
    b.addEventListener('keydown', e => {
      const next = {ArrowRight:Math.min(i + 1,5),ArrowLeft:Math.max(0,i - 1),Home:0,End:5}[e.key];
      if (Number.isInteger(next)) { e.preventDefault(); points[next].focus({preventScroll:true}); }
    });
    sample.querySelector('.series-dots').append(b);
    return b;
  });
  function read(i) {
    current = i;
    const values = data[series];
    const delta = i === 0 ? 0 : values[i] - values[i - 1];
    byId('amount').textContent = format(values[i]);
    byId('change').textContent = i === 0 ? 'First check-in' : (delta < 0 ? '−' : '+') + format(Math.abs(delta)) + ' since ' + months[i-1];
    byId('change').classList.toggle('down',delta < 0);
    byId('plot-date').textContent = months[i] + ' 1, 2026';
    points.forEach((pt,j) => {
      pt.setAttribute('aria-pressed',String(j === i));
      pt.tabIndex = j === pinned ? 0 : -1;
    });
  }
  function plot(name) {
    series = name;
    sample.classList.toggle('bitcoin',series === 'btc');
    tabs.forEach(b => b.setAttribute('aria-pressed',String(series === b.dataset.series)));
    byId('plot-note').textContent = series === 'btc' ? 'Already included in net worth' : 'Assets, including Bitcoin, minus debts';
    const values = data[series], lo = Math.min(...values), hi = Math.max(...values);
    const coords = values.map((value,i) => {
      const y = 94 - (value - lo) / (hi - lo) * 82;
      const pt = points[i];
      pt.style.setProperty('--p',y/112);
      pt.setAttribute('aria-label',full[i] + ' 1, 2026, ' + format(value));
      return i * 100 + ' ' + y.toFixed(1);
    });
    const path = 'M' + coords.join(' L');
    byId('line').setAttribute('d',path);
    byId('fill').setAttribute('d',path + 'V112H0Z');
    read(pinned);
  }
  tabs.forEach(b => b.addEventListener('click',() => plot(b.dataset.series)));
  sample.querySelector('.series-dots').addEventListener('pointerleave',() => {if (current !== pinned) read(pinned)});
  plot('worth');
})();
