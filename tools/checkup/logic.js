/* Money Checkup: questions and blind-spot rules. Pure logic, no DOM (unit-tested in tests/checkup.test.js).
   No score. Each topic gets a status: red (act soon), amber (worth a look), green (looks covered), or is skipped. */
(function (root) {
'use strict';
var Q = [
 { id: 'ef', q: 'If your income stopped, how long could your savings cover essentials?', hint: 'Rent, food, utilities, insurance, minimum payments.', opts: [['lt1', 'Less than a month'], ['1to3', '1 to 3 months'], ['3to6', '3 to 6 months'], ['6plus', 'More than 6 months']] },
 { id: 'debt', q: 'Do you carry credit card or other high-interest debt from month to month?', opts: [['none', 'No, I pay cards in full'], ['plan', 'Yes, and I have a payoff plan'], ['noplan', 'Yes, and it isn’t shrinking']] },
 { id: 'plan', q: 'Does your employer offer a retirement plan with a match?', hint: 'For example a 401(k) or 403(b) where your employer adds money when you contribute.', opts: [['full', 'Yes, and I contribute enough to get the full match'], ['below', 'Yes, but I contribute less than the match'], ['unsure', 'Yes, but I’m not sure about the match'], ['none', 'No employer plan or match']] },
 { id: 'age', q: 'How old are you?', hint: 'Used only to pick a rule-of-thumb retirement benchmark.', opts: [['u30', 'Under 30'], ['30s', '30 to 39'], ['40s', '40 to 49'], ['50s', '50 to 59'], ['60p', '60 or older']] },
 { id: 'ret', q: 'Roughly how much have you saved for retirement, compared with your yearly income?', hint: 'All retirement accounts together. A rough guess is fine.', opts: [['0', 'Nothing yet'], ['lt1', 'Less than 1× my income'], ['1to3', '1× to 3×'], ['3to6', '3× to 6×'], ['6to8', '6× to 8×'], ['8p', 'More than 8×'], ['unsure', 'Not sure']] },
 { id: 'taxadv', q: 'Do you use tax-advantaged accounts, such as a 401(k), IRA or HSA?', opts: [['yes', 'Yes, regularly'], ['some', 'Sometimes, or only a little'], ['no', 'No'], ['unsure', 'Not sure what counts']] },
 { id: 'hdhp', q: 'Is your health insurance a high-deductible health plan (HDHP)?', hint: 'If you’re not sure, your plan documents or HR can tell you.', opts: [['hsa', 'Yes, and I have an HSA'], ['nohsa', 'Yes, but no HSA'], ['no', 'No'], ['unsure', 'Not sure']] },
 { id: 'dependents', q: 'Does anyone depend on your income?', hint: 'Children, a partner, a parent you support.', opts: [['yes', 'Yes'], ['no', 'No']] },
 { id: 'ins', q: 'Do you have life and disability insurance?', hint: 'Through work or on your own.', when: function (a) { return a.dependents === 'yes'; }, opts: [['both', 'Both'], ['one', 'Only one of them'], ['neither', 'Neither'], ['unsure', 'Not sure']] },
 { id: 'benef', q: 'Have you named beneficiaries on your retirement accounts and insurance?', hint: 'These often take priority over what a will says, so they matter a lot.', opts: [['yes', 'Yes, and they’re up to date'], ['old', 'Yes, but not reviewed in years'], ['no', 'No'], ['unsure', 'Not sure']] },
 { id: 'will', q: 'Do you have a will?', opts: [['yes', 'Yes, and it’s current'], ['old', 'Yes, but it’s out of date'], ['no', 'No']] },
 { id: 'fees', q: 'Do you know what you pay in investment fees each year?', hint: 'Fund expense ratios plus any advisor fee.', opts: [['low', 'Yes, and they’re low'], ['high', 'Yes, and they seem high'], ['unknown', 'No idea'], ['none', 'I don’t have investments']] },
 { id: 'subs', q: 'When did you last review your subscriptions and recurring charges?', opts: [['recent', 'In the last 3 months'], ['year', 'Sometime this year'], ['never', 'Can’t remember']] },
 { id: 'credit', q: 'Have you checked your credit reports this year, or frozen your credit?', opts: [['both', 'Checked and frozen'], ['checked', 'Checked, not frozen'], ['frozen', 'Frozen, not checked recently'], ['neither', 'Neither']] },
 { id: 'events', q: 'Anything big coming up in the next year?', hint: 'Pick all that apply.', multi: true, opts: [['job', 'Job change or layoff'], ['baby', 'A baby'], ['home', 'Buying a home'], ['marriage', 'Marriage'], ['parent', 'Caring for a parent'], ['none', 'Nothing planned']] }
];

/* Rule-of-thumb benchmark: Fidelity Investments' widely cited retirement savings guideline
   ("Aim to save at least 1x your salary by 30, 3x by 40, 6x by 50, 8x by 60, and 10x by 67"). Index into the 'ret' bands. */
var BANDS = ['0', 'lt1', '1to3', '3to6', '6to8', '8p'];
var TARGET = { u30: 1, '30s': 2, '40s': 3, '50s': 4, '60p': 5 }; // band index meeting the guideline's lower milestone for that decade
var LINK = function (slug, label) { return { href: '../' + slug + '/', label: label }; };
var SOON = { soon: true, label: 'Guide coming soon' };

function evaluate(a) {
  var out = [], add = function (id, status, title, why, step, link) { out.push({ id: id, status: status, title: title, why: why, step: step, link: link || SOON }); };
  // 1 Emergency fund (3-6 months is a common rule of thumb)
  if (a.ef) add('ef', a.ef === 'lt1' ? 'red' : a.ef === '1to3' ? 'amber' : 'green', 'Emergency fund',
    a.ef==='lt1'?'A gap in income could affect the next round of bills.':'Months of essential expenses give savings a time frame. The right cushion varies by household.',
    'How much would one month of essentials cost? Try changing just one expense.', LINK('emergency-fund-runway', 'Emergency fund runway'));
  // 2 High-interest debt
  if (a.debt) add('debt', a.debt === 'noplan' ? 'red' : a.debt === 'plan' ? 'amber' : 'green', 'High-interest debt',
    a.debt==='none'?'You reported no ongoing high-interest balance.':'Interest rates and payment timing both affect the cost of a balance.',
    'Which balance has the highest rate? Compare payoff dates using the same monthly payment.', LINK('debt-payoff-planner', 'Debt payoff planner'));
  // 3 Employer match
  if (a.plan && a.plan !== 'none') add('match', a.plan === 'below' ? 'red' : a.plan === 'unsure' ? 'amber' : 'green', 'Employer match',
    a.plan==='full'?'You report contributing enough for the full match. Plan rules determine how much applies.':'A match is an employer contribution tied to plan rules. The formula and timing can vary.',
    'Where does the plan list the match formula, eligibility and vesting schedule? Try a fictional paycheck.', LINK('explain-my-401k', '401(k) explainer'));
  // 4 Retirement savings vs. rule of thumb
  if (a.ret && a.age) {
    var st;
    if (a.ret === 'unsure') st = 'amber';
    else if (a.age === 'u30') st = a.ret === '0' ? 'amber' : 'green';
    else { var gap = TARGET[a.age] - BANDS.indexOf(a.ret); st = gap <= 0 ? 'green' : gap === 1 ? 'amber' : 'red'; }
    add('ret', st, 'Retirement savings',
    a.ret==='unsure'?'A rough comparison starts with your retirement balances and annual income.':'This topic uses a broad age and income benchmark. It cannot tell whether you have enough to retire.',
    'How would a different time horizon change the monthly amount in an example?', LINK('money-timeline', 'Money timeline'));
  }
  // 5 Tax-advantaged accounts
  if (a.taxadv) add('taxadv', a.taxadv === 'no' ? 'red' : a.taxadv === 'yes' ? 'green' : 'amber', 'Tax-advantaged accounts',
    'Account types differ in when taxes apply and which contributions or withdrawals qualify.',
    'What changes if a future tax rate is lower, equal or higher?', LINK('roth-vs-traditional', 'Roth vs. traditional'));
  // 6 HSA (eligibility requires an HSA-qualified high-deductible plan; see IRS Publication 969)
  if (a.hdhp && a.hdhp !== 'no') add('hsa', a.hdhp === 'nohsa' ? 'amber' : a.hdhp === 'unsure' ? 'amber' : 'green', 'Health savings account (HSA)',
    'A high deductible alone does not establish eligibility to contribute to a health savings account.',
    'Does the plan qualify for an HSA, and what other eligibility rules apply?', SOON);
  // 7 Insurance (only if dependents)
  if (a.dependents === 'yes' && a.ins) add('ins', a.ins === 'both' ? 'green' : a.ins === 'neither' ? 'red' : 'amber', 'Life & disability insurance',
    'Life and disability policies cover different events. Selecting a box here cannot establish whether coverage is adequate.',
    'Where are the coverage limits, exclusions and end dates listed? Which terms need clarification?', SOON);
  // 8 Beneficiaries
  if (a.benef) add('benef', a.benef === 'yes' ? 'green' : a.benef === 'no' ? 'red' : 'amber', 'Beneficiaries',
    'Account records, plan rules and applicable law can affect who receives assets.',
    'Who is listed today, and how can the administrator confirm the designation?', SOON);
  // 9 Will
  if (a.will) add('will', a.will === 'yes' ? 'green' : (a.will === 'no' && a.dependents === 'yes') ? 'red' : 'amber', 'Will & estate basics',
    'A will records wishes. Applicable law and other documents can also matter.',
    'Which documents exist, and what should an estate attorney clarify about local law?', SOON);
  // 10 Fees
  if (a.fees && a.fees !== 'none') add('fees', a.fees === 'low' ? 'green' : a.fees === 'high' ? 'red' : 'amber', 'Investment fees',
    a.fees === 'low' ? 'Low fees leave more of your returns with you.' : 'Fees come out every year whether you gain or lose money, and over decades they compound.',
    'How does a small difference in annual costs add up over time?', LINK('fee-x-ray', 'Fee X-ray'));
  // 11 Subscriptions
  if (a.subs) add('subs', a.subs === 'recent' ? 'green' : 'amber', 'Subscriptions',
    'Recurring charges can change after a trial or renewal.',
    'Which charges repeat each month? Use sample data to see how renewals add up.', LINK('subscription-leak-finder', 'Subscription tracker'));
  // 12 Credit (FTC: freezes are free to place and lift; free weekly reports at AnnualCreditReport.com)
  if (a.credit) add('credit', a.credit === 'both' ? 'green' : a.credit === 'neither' ? 'red' : 'amber', 'Credit report & freeze',
    'A credit report shows reported activity. A freeze restricts access but cannot prevent every kind of fraud.',
    'What can a freeze prevent, and how does it differ from checking a report?', SOON);
  // 13 Life events
  var ev = (a.events || []).filter(function (e) { return e !== 'none'; }), E = {
    job: ['Job change ahead', 'Who can confirm final pay and benefit dates?', { href: '../guides/lost-my-job/', label: 'Lost-my-job guide' }],
    baby: ['Baby on the way', 'How would leave affect income, expenses and benefit dates?', SOON],
    home: ['Buying a home', 'What costs would continue after closing, and which are one-time expenses?', LINK('rent-vs-buy', 'Rent vs. buy')],
    marriage: ['Getting married', 'Which shared expenses and account records would you like to discuss?', SOON],
    parent: ['Caring for a parent', 'Which expenses are recurring, and who can explain available support?', LINK('emergency-fund-runway', 'Emergency fund runway')] };
  ev.forEach(function (e) { if (E[e]) add('event-' + e, 'amber', E[e][0], 'Big life changes are when money gaps tend to open.', E[e][1], E[e][2]); });
  // Priority: red, then amber, then green; within a status, keep the order above (cash flow and safety first).
  var rank = { red: 0, amber: 1, green: 2 };
  out.forEach(function (x, i) { x.order = i; });
  out.sort(function (x, y) { return rank[x.status] - rank[y.status] || x.order - y.order; });
  return out;
}
function visible(a) { return Q.filter(function (q) { return !q.when || q.when(a); }); }
var api = { QUESTIONS: Q, evaluate: evaluate, visible: visible, BENCHMARK_SOURCE: 'Fidelity: Aim to save at least 1x your salary by 30, 3x by 40, 6x by 50, 8x by 60, and 10x by 67. https://www.fidelity.com/viewpoints/retirement/how-much-do-i-need-to-retire' };
root.PT_CHECKUP = api;
if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
