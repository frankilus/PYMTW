(function () {
var D = window.PT_DATA, form = PT.$('#wiz');
var endEl = form.querySelector('[name=end]'), startEl = form.querySelector('[name=start]');
endEl.min=D.btcRange[0]; endEl.value = D.btcRange[1]; endEl.max = D.btcRange[1]; startEl.max = D.btcRange[1]; startEl.min = D.btcRange[0];
PT.$('#asof').textContent = (function (k) { var p = k.split('-'); return PT.monthName(new Date(+p[0], p[1] - 1, 1), true); })(D.btcRange[1]);
var lbl = function (k) { var p = k.split('-'); return PT.monthName(new Date(+p[0], p[1] - 1, 1)); };
PT.wizard(form, function (v) {
  var s = v.start < D.btcRange[0] ? D.btcRange[0] : v.start, e = v.end > D.btcRange[1] ? D.btcRange[1] : v.end;
  if (e < s) { var t = s; s = e; e = t; }
  var b = PT.calc.dca(D.btc, s, e, v.amount), spxOK = s >= D.spxRange[0], x = spxOK ? PT.calc.dca(D.spx, s, e, v.amount) : null;
  var gain = b.value / b.invested - 1;
  var low=b.points.reduce(function(a,p){return p[2]/p[1]<a[2]/a[1]?p:a;});
  var gap=Math.max(0,1-low[2]/low[1]);
  var risk=gap>=0.0005?'In '+lbl(low[0])+', the example was worth '+PT.money(low[2])+' against '+PT.money(low[1])+' contributed. That was the largest percentage shortfall in this window ('+PT.pct(gap,1)+').':'No sampled month was more than 0.05% below contributions in this window. Losses between observations are still possible.';
  PT.renderResult(PT.$('#out'), { share: ['bitcoin-dca-backtester', {gainPct: gain,start:b.keys[0],end:b.keys[b.keys.length-1],gap:gap}],
    label: 'Your ' + PT.money(b.invested) + ' would be worth', big: PT.money(b.value),
    sentence: 'Buying ' + PT.money(v.amount) + ' of bitcoin every month from ' + lbl(s) + ' to ' + lbl(e) + ' would have turned ' + PT.money(b.invested) + ' into <b>' + PT.money(b.value) + '</b> (' + (gain >= 0 ? '+' : '') + PT.pct(gain, 0) + ')' + (x ? ', compared with ' + PT.money(x.value) + ' in the S&amp;P 500 price index.' : '. The S&amp;P 500 comparison needs a start date of January 2017 or later.'),
    stats: [['Bitcoin bought', b.units.toFixed(4) + ' BTC'], ['Average cost', PT.money(b.avgCost)], ['Lump sum on day one', PT.money(b.lumpValue)]],
    chart: true,
    extra: '<div class="card"><h3>What happened along the way?</h3><p class="hint">'+risk+'</p><p class="hint">FRED monthly averages (CBBTCUSD and SP500) hide daily moves. The index excludes dividends. Fees and taxes are excluded. Try changing the start month.</p></div>',
    next: 'What would a sharp price drop mean for your household?',
    nextLink: ['Explore Bitcoin risk →', '/bitcoin/#evaluate']
  });
  var series = [{ name: 'Bitcoin DCA value', color: '#0a7c55', points: b.points.map(function (p, i) { return [i, p[2]]; }), area: true }, { name: 'Total invested', color: '#c3c3ca', points: b.points.map(function (p, i) { return [i, p[1]]; }), width: 2, dash: true }];
  if (x) series.splice(1, 0, { name: 'S&P 500 DCA value', color: '#3a3a3f', points: x.points.map(function (p, i) { return [i, p[2]]; }), width: 2 });
  var ticks = []; b.keys.forEach(function (k, i) { if (k.slice(5) === '01' && (b.keys.length < 60 || +k.slice(0, 4) % 2 === 0)) ticks.push(i); });
  PT.lineChart(PT.$('#chart'), { series: series, xTicks: ticks, xFmt: function (i) { return b.keys[i] ? b.keys[i].slice(0, 4) : ''; } });
});
if(PT.isDemo) startEl.value='2021-11';
if (PT.isDemo) for (var i = 0; i < 2; i++) PT.$('[data-next]').click();
})();
