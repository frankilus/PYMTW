"""Binder offer price clarity + /tools/ home placement (2026-12-09).
The tax-lot page's 'Who else should know where these records are?' answer (visible <details> and the
FAQPage JSON-LD) says the plan is free to build and the printable binder is a one-time $29; it no longer
calls the binder free, and the page stays tracker-free. The /tools/ plan-feature link carries
data-binder-placement="tools-home-feature" and home.js counts it with the site-analytics opt-outs."""
from pathlib import Path
import json, re, hashlib
R=Path(__file__).resolve().parents[1]
s=(R/'tools/bitcoin-tax-lot-cleanup/index.html').read_text()
Q='Who else should know where these records are?'
nodes=[n for m in re.findall(r'<script type="application/ld\+json">(.*?)</script>',s,re.S) for j in [json.loads(m)] for n in (j.get('@graph',[j]) if isinstance(j,dict) else j)]
faq=[j for j in nodes if j.get('@type')=='FAQPage']
assert len(faq)==1
ans=[q['acceptedAnswer']['text'] for q in faq[0]['mainEntity'] if q['name']==Q]
assert len(ans)==1
vis=re.search(r'<details><summary>'+re.escape(Q)+r'</summary><p>(.*?)</p></details>',s,re.S)
assert vis
vis_text=re.sub(r'<[^>]+>','',vis.group(1))
assert vis_text==ans[0],(vis_text,ans[0])
for t in (vis_text,ans[0]):
    # 2026-12-16 re-baseline: since the Dec 12 paid-binder launch the whole plan is a one-time $29 purchase
    # (no longer 'free to build'); the FAQ states the price and that printing/PDF are included.
    assert '$29' in t and 'costs $29' in t and 'Printing and PDF export are included' in t,t
    assert 'free Bitcoin household plan' not in t and not re.search(r'free[^.]*binder',t,re.I),t
    assert not re.search(r'guarantee|refund|limited time|only \d+ left',t,re.I),t
assert 'href="/tools/bitcoin-household-plan/">Bitcoin household plan</a>' in vis.group(1)
assert "connect-src 'none'" in s and 'data-binder-placement' not in s and not re.search(r'goatcounter|site-analytics|tools\.js',s)
h=(R/'tools/index.html').read_text(); js=(R/'tools/v7/home.js').read_text()
assert h.count('data-binder-placement=')==1
assert '<a class="plan-link plan-feature-link" href="/tools/bitcoin-household-plan/" data-binder-placement="tools-home-feature">' in h
assert 'v7/home.js?v='+hashlib.sha256(js.encode()).hexdigest()[:12] in h,'home.js cache-buster matches content'
assert '$29 once' in h and 'buy.stripe.com' not in h  # 2026-12-16: Dec 12 redesign wording 'Guided plan and printable PDF · $29 once'
for t in ["a[data-binder-placement]","navigator.doNotTrack==='1'","window.doNotTrack==='1'","navigator.globalPrivacyControl","typeof window.goatcounter?.count==='function'","/binder-click'","event:true","referrer:''"]:
    assert t in js,t
print('binder price clarity ok: tax-lot FAQ ($29, visible == JSON-LD), tools-home-feature placement')
