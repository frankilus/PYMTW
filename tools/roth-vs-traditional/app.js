(function () {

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
PT.wizard(PT.$('#wiz'), function (v) {
  var now = (+v.fed) + v.state;
  // yearly contributions: sum each year's contribution growing for the remaining years
  var roth = 0, trad = 0, pts = [];
  for (var y = 1; y <= v.years; y++) { roth = (roth + v.contrib) * (1 + v.ret); trad = (trad + v.contrib / (1 - now)) * (1 + v.ret); pts.push([y, roth, trad * (1 - v.taxLater)]); }
  const tradNet=trad*(1-v.taxLater),gross=v.contrib/(1-now);
  const diff=Math.abs(roth-tradNet);
  const matrix=[Math.max(0,v.taxLater-.05),v.taxLater,Math.min(1,v.taxLater+.05),now]
    .map(r=>+r.toFixed(6)).filter((r,i,a)=>a.indexOf(r)===i).sort((a,b)=>a-b)
    .map(r=>'<tr><th scope="row">'+PT.pct(r,1)+(Math.abs(r-v.taxLater)<1e-6?' •':'')+'</th><td>'+PT.money(roth)+'</td><td>'+PT.money(trad*(1-r))+'</td></tr>').join('');
  const limits=Math.max(gross,v.contrib)>7500?'At least one example exceeds the 2026 general IRA limit of $7,500 before catch-up contributions. ':'';
  PT.renderResult(PT.$('#out'), {share:['roth-vs-traditional',{}],
    label:'Modeled after-tax difference',
    big:PT.money(diff),
    sentence:'At the same annual take-home cost over '+v.years+' years, '+(diff<.5?'the two projected balances are equal to the nearest dollar.':'the '+(roth>tradNet?'Roth':'traditional')+' example has the higher balance at a '+PT.pct(v.taxLater,1)+' withdrawal tax rate.')+' This comparison models tax timing only.',
    stats:[['Roth after tax',PT.money(roth)],['Traditional after tax',PT.money(tradNet)],['Equal outcomes at',PT.pct(now,1)]],
    chart:true,
    extra:'<div class="card"><h3>What if the tax rate changes?</h3><p>Only the retirement rate varies. The dot marks the rate you entered.</p><div class="compare-grid"><table><thead><tr><th>Rate</th><th>Roth</th><th>Traditional</th></tr></thead><tbody>'+matrix+'</tbody></table></div></div>'+
      '<div class="card"><h3>Why the contributions differ</h3><p>The model compares '+PT.money(v.contrib)+' of after-tax Roth contributions with '+PT.money(gross)+' of pre-tax traditional contributions each year. It assumes a full traditional deduction today, equal returns, and qualified Roth withdrawals.</p><p><b>'+limits+'</b>Both examples are uncapped. Actual contributions depend on the account, income, age, compensation and plan rules. Workplace limits differ from IRA limits.</p><a href="https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-ira-contribution-limits">Check IRA limits at the IRS ↗</a></div>',
    next: 'How much could fees change the balance you just compared?',
    nextLink: ['Compare investment fees →','../fee-x-ray/']
  });
  PT.lineChart(PT.$('#chart'), { series: [{ name: 'Roth (after tax)', color: '#0a7c55', points: [[0, 0]].concat(pts.map(function (p) { return [p[0], p[1]]; })) }, { name: 'Traditional (after tax)', color: '#8a8a92', points: [[0, 0]].concat(pts.map(function (p) { return [p[0], p[2]]; })), dash: true }], xFmt: function (y) { return y ? 'Yr ' + y : 'Now'; } });
});
if (PT.isDemo) for (var i = 0; i < 3; i++) PT.$('[data-next]').click();
})();
