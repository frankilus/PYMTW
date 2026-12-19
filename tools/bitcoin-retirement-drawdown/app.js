/* Bitcoin Retirement Drawdown Planner UI. All math is in core.js; nothing typed here leaves the browser. */
(function () {
var form = PT.$('#wiz'), last = null;
form._v_ages = function () {
  var v = PT.values(form);
  if (v.age < 18 || v.age > 100) return 'Enter your age now (18 to 100).';
  if (v.retireAge < v.age) return 'Your retirement age can’t be earlier than your age now. Enter your age now to retire today.';
  if (v.planAge <= v.retireAge || v.planAge > 110) return 'Plan to an age after you retire (up to 110).';
  return '';
};
var COLORS = { base: '#0a7c55', bear: '#b42727', badFirst: '#d9730d', badLast: '#1769a8', flat: '#8a8a92' };
function btc(n) { return (n >= 10 ? n.toFixed(2) : n >= 1 ? n.toFixed(3) : n.toFixed(4)) + ' BTC'; }
function today(row, o) { return row.endTotal / Math.pow(1 + o.inflation, row.t + 1); }
function outcome(s, o) { return s.lasts ? 'Through age ' + o.planAge : 'Gap at age ' + s.depletedAge; }

function table(r, id) {
  var o = r.input, s = r.scenarios[id], rows = s.rows.filter(function (x) { return x.retired; });
  var h = '<div class="scroll dd-tbl-wrap" tabindex="0" role="region" aria-label="Year-by-year table"><table class="tbl dd-tbl"><caption class="sr-only">Year by year, ' + PT.esc(DD.SCENARIOS.filter(function (x) { return x.id === id; })[0].name) + ', in future dollars</caption><thead><tr><th>Age</th><th class="n">BTC price</th><th class="n">BTC sold</th><th class="n">BTC left</th><th class="n">401(k)/IRA out</th><th class="n">Roth out</th><th class="n">Federal tax</th><th class="n">Gain at 0%</th><th class="n">End balance</th></tr></thead><tbody>';
  rows.forEach(function (x) {
    var out = x.shortfall > 1;
    h += '<tr' + (out ? ' class="out"' : '') + '><td>' + x.age + ' <span style="color:var(--ink-3)">(' + x.year + ')</span></td><td class="n">' + PT.short(x.price) + '</td><td class="n">' + (x.sold > 0 ? x.sold.toFixed(4) : '0') + '</td><td class="n">' + (x.btcLeft > 0 ? x.btcLeft.toFixed(4) : '0') + '</td><td class="n">' + PT.short(x.iraDraw) + (x.rmd > 0 ? '<span class="tag">RMD</span>' : '') + '</td><td class="n">' + PT.short(x.rothDraw) + '</td><td class="n">' + PT.money(x.tax) + '</td><td class="n">' + PT.money(x.gainAt0) + '</td><td class="n">' + (out ? 'Short ' + PT.short(x.shortfall) : PT.short(x.endTotal)) + '</td></tr>';
  });
  return h + '</tbody></table></div>';
}

function render(v) {
  var o = DD.clean(v), sc = {}, out = PT.$('#out');
  DD.SCENARIOS.forEach(s => sc[s.id] = DD.simulate(o, s.id));
  var r = {input:o, scenarios:sc}, base=sc.base;
  last = r;
  const paths=DD.SCENARIOS;
  const gaps=paths.filter(s=>!sc[s.id].lasts).sort((a,b)=>sc[a.id].depletedAge-sc[b.id].depletedAge);
  const lasting=paths.length-gaps.length;
  const firstGap=gaps.length?sc[gaps[0].id].depletedAge:null;
  const start=gaps.length?gaps[0].id:'base';
  const sentence='At <b>'+PT.money(o.spend)+' a year</b> in today’s dollars, '+lasting+' of 5 examples cover the full spending amount through age '+o.planAge+'. '+(gaps.length?'The first gap appears at age <b>'+firstGap+'</b> ('+gaps.filter(s=>sc[s.id].depletedAge===firstGap).map(s=>s.name).join(', ')+').':'Other market paths could still produce a shortfall.')+' These are hypothetical paths, not odds of success.';
  const cards=paths.map(s=>{
    const x=sc[s.id];
    return '<div class="sc '+(x.lasts?'ok':'bad')+'"><small>'+s.name+'</small><b>'+outcome(x,o)+'</b><span>'+(x.lasts?PT.short(x.endReal)+' left in today’s dollars':'First spending gap')+'</span></div>'
  }).join('');
  const first=base.rows.find(x=>x.retired);
  const alt=Object.assign({},o,{order:o.order==='smart'?'ira':'smart'});
  const altCount=paths.filter(s=>DD.simulate(alt,s.id).lasts).length;
  const summary='<div class="card"><h3>Why outcomes differ</h3><p>The crash example assumes a recovery to the base price path after four years. In Low growth, the bitcoin price only keeps up with inflation. A long stretch of slow growth can matter as much as a sudden drop.</p><p><b>Order of withdrawals.</b> Switching to the '+(o.order==='smart'?'retirement account':'bitcoin')+' first example while keeping spending unchanged covers the full period in '+altCount+' of 5 paths. Timing and tax assumptions can change the comparison.</p></div>';
  const zero='<details class="card"><summary>How the model treats taxes</summary><p>In the first retirement year of the base case, modeled bitcoin sales total '+PT.money(first.sale)+'. The model assigns '+PT.money(first.gainAt0)+' of gains to the 0% federal bracket. It assumes long-term gains, simplified deductions and required distributions starting at age '+o.rmdStart+'.</p><p>Federal estimates only. State taxes, penalties, individual eligibility and future changes can alter the result. A tax professional can check the assumptions.</p></details>';
  const trial='<div class="card experiment"><h3>Change one thing</h3><p>Keep all five paths and change just the annual spending amount.</p><label>Annual spending in today’s dollars<input id="try-spend" inputmode="decimal" value="'+o.spend+'"></label><button type="button" class="btn" id="rerun">Compare again</button><p id="trial-error" role="alert"></p></div>';
  var pick = '<h3 style="font-size:20px;letter-spacing:-.02em;margin:28px 0 8px">Year by year</h3><p class="hint" style="margin-bottom:8px">Future dollars, from the year you retire. Swipe sideways on a phone to see every column.</p><div class="dd-pick"><div class="seg" role="radiogroup" aria-label="Scenario for the table">' + DD.SCENARIOS.map(function (s, i) { return '<label><input type="radio" name="dd-scn" value="' + s.id + '"' + (s.id===start ? ' checked' : '') + '><span>' + s.name + '</span></label>'; }).join('') + '</div></div><div id="dd-table">' + table(r, start) + '</div>';
  PT.renderResult(out, {
    label:'Annual spending tested',
    big:PT.money(o.spend),
    sentence:sentence,
    chart:true,
    extra:'<div class="dd-scen" id="dd-scen">'+cards+'</div>'+trial+summary+zero+pick,
    next:'How do ongoing costs affect a long-term example?',
    nextLink:['Explore fees →','../fee-x-ray/']
  });
  out.querySelector('#rerun').onclick=()=>{
    const raw=out.querySelector('#try-spend').value.replace(/[$,]/g,'').trim()
    if(!/^\d+(?:\.\d{1,2})?$/.test(raw)||Number(raw)>1e9){out.querySelector('#trial-error').textContent='Enter an amount between 0 and 1 billion dollars.';return}
    form.elements.spend.value=raw;render(PT.values(form));out.tabIndex=-1;out.focus({preventScroll:true});out.scrollIntoView()
  };
  out.querySelector('#try-spend').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();out.querySelector('#rerun').click()}};
  PT.lineChart(PT.$('#chart'), { title: 'Total savings by scenario, in today’s dollars',
    series: DD.SCENARIOS.map(function (s) { var x = sc[s.id]; return { name: s.name, color: COLORS[s.id], width: 2, dash: s.id === 'flat', points: [[o.age, o.btc * o.btcPrice + o.ira + o.roth]].concat(x.rows.map(function (row) { return [row.age + 1, Math.max(0, row.shortfall > 1 ? 0 : today(row, o))]; })) }; }),
    xFmt: function (a) { return 'Age ' + Math.round(a); } });
  PT.$$('input[name="dd-scn"]', out).forEach(function (el) { el.addEventListener('change', function () { PT.$('#dd-table').innerHTML = table(last, el.value); }); });
}

// Only these two projection tools use these bounds.
const projection = PT.$('#wiz');
projection.addEventListener('input',()=>PT.$('#out').classList.remove('show'));
PT.$$('.step',projection).forEach((step,i)=>{
  const previous=projection['_v_'+step.dataset.validate];
  step.dataset.validate='projection'+i;
  projection['_v_'+step.dataset.validate]=()=>{
    for(const field of step.querySelectorAll('input[inputmode="decimal"]')){
      const raw=field.value.trim(), name=field.name;
      if(!raw&&!field.required)continue;
      const pct=field.hasAttribute('data-pct');
      const clean=pct?raw.replace(/%$/,''):raw.replace(/^\$/,'');
      if(!/^-?(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d*)?|\.\d+)$/.test(clean)){
        field.focus();return 'Check this number and try again.';
      }
      const n=Number(clean.replace(/,/g,''));
      if(!pct&&(n<0||n>1e12)){field.focus();return 'Enter an amount from 0 to 1 trillion.'}
      if(/age$|years/i.test(name)&&(!Number.isInteger(n)||n>110||n<0))return 'Enter a whole number of years from 0 to 110.';
      if(name==='years'&&(n<1||n>100))return 'Choose between 1 and 100 whole years.';
      if(name==='btcPrice'&&!n)return 'Enter a Bitcoin price above zero.';
      if(name==='state'&&(n<0||n+100*Number(projection.elements.fed.value)>=100))return 'Use a nonnegative state rate and a combined tax rate below 100%.';
      if(name==='taxLater'&&(n<0||n>100))return 'Enter a tax rate from 0% to 100%.';
      if(pct&&(n<=-100||n>100))return 'For this model, use a rate above −100% and up to 100%.';
    }
    return previous?previous():'';
  };
});
PT.wizard(form, render);
if (PT.isDemo) for (var i = 0; i < 6; i++) PT.$('[data-next]').click();
})();
