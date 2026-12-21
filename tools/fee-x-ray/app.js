(function () {
var form = PT.$('#wiz'), body = PT.$('#funds tbody'), out = PT.$('#out');
var steps = PT.$$('.step', form), results = PT.$('#results');
function clearResult() {
  results.classList.remove('show');
  out.textContent = '';
  PT._lastShare = null;
}
form.addEventListener('input', clearResult);
form.addEventListener('change', clearResult);
PT.$('[data-back]', form).addEventListener('click', clearResult);
PT.$('[data-next]', form).addEventListener('click', clearResult);

function addRow(d) {
  d = d || { name: '', bal: '', er: '' };
  var tr = document.createElement('tr');
  tr.innerHTML = '<td><input data-k="name" aria-label="Fund name or ticker" placeholder="Fund name or ticker" value="' + PT.esc(d.name) + '"></td><td><input data-k="bal" aria-label="Fund balance in dollars" inputmode="decimal" placeholder="25,000" value="' + d.bal + '"></td><td><input data-k="er" aria-label="Expense ratio in percent" inputmode="decimal" placeholder="0.50" value="' + d.er + '"></td><td><button type="button" class="x" aria-label="Remove fund">×</button></td>';
  tr.querySelector('.x').onclick = function () { if (body.rows.length > 1) { tr.remove(); clearResult(); } };
  body.appendChild(tr);
}
[{ name: 'Large-cap growth fund', bal: 60000, er: 0.85 }, { name: 'Target-date 2050', bal: 40000, er: 0.45 }, { name: 'Bond fund', bal: 20000, er: 0.6 }].forEach(addRow);
PT.$('#add').onclick = function () { addRow(); clearResult(); };

// The shared wizard reads numeric prefixes. Validate each whole field before it does.
function dollars(raw) {
  var s = raw.trim().replace(/^\$\s*/, '');
  if (!/^(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?|\.\d{1,2})$/.test(s)) return NaN;
  var value = Number(s.replace(/,/g, ''));
  return value <= 1e11 ? value : NaN;
}
function percent(raw, min) {
  var s = raw.trim().replace(/\s*%$/, '');
  if (!/^-?(?:\d+(?:\.\d{1,4})?|\.\d{1,4})$/.test(s)) return NaN;
  var value = Number(s);
  return value >= min && value <= 100 ? value / 100 : NaN;
}
function invalid(field, message) {
  var step = steps.indexOf(field.closest('.step'));
  if (step >= 0 && !steps[step].classList.contains('on')) wizard.go(step);
  field.focus();
  return message;
}
function funds() {
  return PT.$$('tr', body).map(function (tr) {
    var bal = PT.$('[data-k=bal]', tr), er = PT.$('[data-k=er]', tr);
    return { name: PT.$('[data-k=name]', tr).value.trim() || 'Fund', bal: dollars(bal.value), er: percent(er.value, 0), balanceField: bal, ratioField: er };
  });
}
form._v_funds = function () {
  var rows = funds(), hasBalance = false;
  for (var i = 0; i < rows.length; i++) {
    var fund = rows[i];
    if (!Number.isFinite(fund.bal)) return invalid(fund.balanceField, 'Fund ' + (i + 1) + ' needs a balance from $0 to $100 billion, with up to two decimal places.');
    if (!Number.isFinite(fund.er)) return invalid(fund.ratioField, 'Enter an expense ratio from 0% to 100% for fund ' + (i + 1) + ', with up to four decimal places.');
    if (fund.bal > 0) hasBalance = true;
  }
  if (!hasBalance) return 'Add at least one fund with a positive balance.';
};
steps[1].dataset.validate = 'advisor';
form._v_advisor = function () {
  var field = form.elements.advisor;
  if (!Number.isFinite(percent(field.value, 0))) return invalid(field, 'Enter an advisor fee from 0% to 100%, with up to four decimal places.');
};
steps[2].dataset.validate = 'plan';
form._v_plan = function () {
  // Recheck earlier steps in case the browser restored or autofilled a value.
  var error = form._v_funds() || form._v_advisor(), f = form.elements;
  if (error) return error;
  if (!Number.isFinite(dollars(f.monthly.value))) return invalid(f.monthly, 'Enter a monthly amount from $0 to $100 billion, with up to two decimal places.');
  if (!/^\d+$/.test(f.years.value.trim()) || +f.years.value < 1 || +f.years.value > 100) return invalid(f.years, 'Enter a whole number of years from 1 to 100.');
  if (!Number.isFinite(percent(f.ret.value, -100))) return invalid(f.ret, 'Enter a return from −100% to 100%, with up to four decimal places.');
};

function amount(n) {
  if (n > 0 && n < 0.005) return 'less than $0.01';
  return PT.money(n, n > 0 && n < 1 ? 2 : 0);
}
function rate(n) {
  if (n > 0 && n < 0.0000005) return 'under 0.0001%';
  return PT.pct(n, Math.abs(n * 10000 - Math.round(n * 10000)) > 1e-8 ? 4 : 2);
}
var wizard = PT.wizard(form, function (v) {
  var fs = funds().filter(function (f) { return f.bal > 0; });
  var total = fs.reduce(function (a, f) { return a + f.bal; }, 0);
  var wer = fs.reduce(function (a, f) { return a + f.bal * f.er; }, 0) / total;
  var fee = wer + v.advisor, benchmark = 0.0005;
  var r = PT.calc.fees(total, v.monthly, v.ret, fee, v.years);
  var alternative = PT.calc.fees(total, v.monthly, v.ret, benchmark + v.advisor, v.years);
  var change = alternative.withFee - r.withFee;
  var horizon = v.years + (v.years === 1 ? ' year' : ' years');
  var comparison = 'With the same advisor fee (' + rate(v.advisor) + '), changing only the fund expense ratio to 0.05% ';
  if (Math.abs(wer - benchmark) < 1e-15) comparison += 'would give the same modeled balance. Your weighted fund expense ratio is already 0.05%.';
  else if (Math.abs(change) < 0.005) comparison += 'would change the modeled balance by less than a cent.';
  else comparison += 'would leave about <b>' + amount(Math.abs(change)) + (change > 0 ? ' more' : ' less') + '</b> after ' + horizon + '.';
  var context = fee === 0 ? 'You entered no fund or advisor fees. The two chart lines coincide.' :
    'Your combined annual fee is <b>' + rate(fee) + '</b>. The estimate above compares your ending balance with a no-fee account and includes the growth you could miss.';
  PT.renderResult(out, {
    share: r.cost >= 1 ? ['fee-x-ray', {cost: r.cost}] : null,
    label: 'Estimated cost of all fees over ' + horizon, big: amount(r.cost),
    sentence: context + '<br><br>' + comparison,
    stats: [['Weighted expense ratio', rate(wer)], ['Advisor fee', rate(v.advisor)], ['Annual fees at today’s balance', amount(total * fee)]],
    chart: true,
    extra: '<div class="card"><h3>Annual costs at today’s balances</h3><div id="bars"></div></div>',
    next: 'Where do these fees appear on your retirement statement?',
    nextLink: ['Explore a 401(k) statement →','../explain-my-401k/']
  });
  var shareNote = PT.$('.share-note', out);
  if (shareNote) shareNote.textContent = 'Shares the estimated cost of all fees (' + PT.short(r.cost) + ') and a link to this tool. Fund names and balances stay private.';
  PT.lineChart(PT.$('#chart'), { title: 'Projected balance with and without all fees', series: [{ name: 'With no fees', color: '#8a8a92', points: r.points.map(function (p) { return [p[0], p[1]]; }), dash: true, width: 2 }, { name: 'With your fees', color: '#0a7c55', points: r.points.map(function (p) { return [p[0], p[2]]; }), area: true }], xFmt: function (y) { return y ? 'Yr ' + y : 'Now'; } });
  var items = fs.map(function (f) { return { label: f.name + ' · ' + rate(f.er), value: f.bal * f.er, color: f.er ? undefined : 'transparent' }; });
  if (v.advisor) items.push({ label: 'Advisor · ' + rate(v.advisor), value: total * v.advisor, color: '#b4541a' });
  PT.barChart(PT.$('#bars'), { items: items.sort(function (a, b) { return b.value - a.value; }), fmt: function (x) { return amount(x) + '/yr'; } });
});
if (PT.isDemo) for (var i = 0; i < 3; i++) PT.$('[data-next]').click();
})();
