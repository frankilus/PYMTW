(() => {
  const brief = document.querySelector('[data-brief]');
  const full = brief.dataset.brief === 'full';
  const bitcoin = brief.dataset.brief === 'bitcoin';
  const topics = ['All', 'Personal finance', 'Bitcoin'];
  const params = new URLSearchParams(location.search);
  const dates = Object.keys(briefHistory).sort().reverse();
  const page = location.pathname.split('/')[2];
  const archive = page === 'archive';
  const day = dates.includes(page) ? page : dates[0];
  const editions = briefHistory[day];
  const formatDate = value => new Date(value + 'T12:00:00Z').toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC'
  });
  const briefDate = formatDate(day);
  const entries = dates.flatMap(date => ['Closing', 'Morning'].flatMap(period =>
    (briefHistory[date][period] || []).map(item => ({item, date, period}))));
  const morning = !editions.Closing?.length || (bitcoin && !editions.Closing.some(item => item.topic === 'Bitcoin')) || full && params.get('edition') === 'morning';
  const requested = params.get('topic');
  const active = bitcoin ? 'Bitcoin' : full && (morning ? editions.Morning : editions.Closing).some(item => item.topic === requested) ? requested : 'All';
  const edition = morning ? 'Morning' : 'Closing';
  const stories = morning ? editions.Morning : editions.Closing;
  const seen = new Set();
  const latest = entries.filter(({item}) => {
    const key = item.thread || item.headline;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).map(entry => entry.item);

  function permalink(item) {
    const entry = entries.find(record => record.item === item);
    return '/brief/' + entry.date + '/' + (entry.period === 'Morning' ? '?edition=morning' : '') + '#' + item.id;
  }

  function follow(item) {
    if (!item.thread) return '';
    const chain = entries.filter(record => record.item.thread === item.thread).reverse();
    if (chain.length < 2) return '';
    const pos = chain.findIndex(record => record.item === item);
    const next = chain[pos + 1] || chain[pos - 1];
    return `<aside class="follow"><b>${chain[pos+1] ? 'What happened next?' : 'How we got here'}</b>
      <a href="${permalink(next.item)}">${next.item.headline} →</a>
      <small>${formatDate(next.date)} · ${next.period}</small></aside>`;
  }

  function route(topic, am = morning) {
    const query = new URLSearchParams();
    if (am) query.set('edition', 'morning');
    if (topic !== 'All') query.set('topic', topic);
    return (dates.includes(page) ? '/brief/' + day + '/' : '/brief/') + (query.size ? '?' + query : '');
  }

  function choice(url, label, selected) {
    return `<a href="${url}" ${selected ? 'aria-current="page"' : ''}>${label}</a>`;
  }

  function story(item) {
    const {id, topic, date, headline, summary, takeaway, source, url} = item;
    const record = entries.find(entry => entry.item === item);
    const olderDate = !full && record.date !== dates[0] ? '<small>' + formatDate(record.date) + '</small>' : '';
    const tag = `<span class="category">${item.label || topic}${olderDate}</span>`;
    const style = topic === 'Bitcoin' ? 'coin' : 'money';
    if (!full) return `<a class="brief-row ${style}" href="${permalink(item)}">
      ${tag}<span><strong>${headline}</strong><small>${takeaway}</small></span><span aria-hidden="true">↗</span></a>`;
    return `<article class="${style}" id="${id}">
      <div>${tag}<small>${date}</small></div>
      <div><h2>${headline}</h2><p>${summary}</p>
      <p class="take"><b>Why it matters</b> ${takeaway}</p>${follow(item)}</div>
      <div><a class="citation" href="${url}">${source} ↗</a>
      ${item.extraUrl ? `<a class="citation" href="${item.extraUrl}">${item.extraSource} ↗</a>` : ''}</div></article>`;
  }

  const signup = `<div id="newsletter" class="brief-end"><div><strong>The Long Game</strong><p>One practical money idea on Tuesdays.<br>Bitcoin in plain English on Fridays.</p></div>
      <a data-long-game="brief" href="https://pymtw.beehiiv.com/subscribe">Subscribe free ↗</a></div>`;
  function featuredTool() {
    const titles = display.map(s => s.headline).join(' ');
    const tool = active === 'Bitcoin'
      ? /fee|tax/i.test(titles)
        ? ['bitcoin-tax-lot-cleanup', 'Bitcoin Tax Lot Cleanup', 'See what to check in your transaction records.']
        : ['bitcoin-dca-backtester', 'Bitcoin DCA Backtester', 'Explore how a recurring purchase would have fared over time.']
      : /health/i.test(titles)
        ? ['guides/lost-my-job/cobra-vs-marketplace', 'COBRA vs. Marketplace', 'Changing jobs? Compare two ways to keep health coverage.']
      : /mortgage|rent\b/i.test(titles)
        ? ['rent-vs-buy', 'Rent vs. Buy', 'Compare housing costs over the years you plan to stay.']
      : /savings|grocery|groceries/i.test(titles)
        ? ['emergency-fund-runway', 'Emergency Fund Runway', 'See how long your savings could cover your monthly essentials.']
        : ['checkup', '2-minute Money Checkup', 'Find one practical step to take with your money this week.'];
    return `<aside class="brief-feature" aria-label="Featured tool"><div>
      <small>Free tool</small><h2>${tool[1]}</h2><p>${tool[2]}</p>
      <a href="/tools/${tool[0]}/">Explore ${tool[1]} →</a></div>
      <img loading="lazy" src="${active === 'Bitcoin' ? '/assets/bitcoin-home/bridge-small.webp' : '/tools/v7/lighthouse-small.webp'}" alt=""></aside>
      ${signup}`;
  }

  const filtered = (full ? stories : latest).filter(item => active === 'All' || item.topic === active);
  const display = full ? filtered : filtered.slice(0, bitcoin ? 2 : 3);
  const tabs = topics.filter(topic => topic === "All" || stories.some(item => item.topic === topic)).map(topic => {
    const count = stories.filter(item => topic === 'All' || item.topic === topic).length;
    return choice(route(topic), topic + ' <small>' + count + '</small>', topic === active);
  }).join('');
  const heading = full ? 'h1' : 'h2';
  brief.innerHTML = `
    <div class="brief-head">
      <div><div class="dateline">${briefDate}</div>
      <${heading}>${bitcoin ? 'Bitcoin in ' : ''}The Daily <em>Brief</em></${heading}></div>
      ${full ? `<nav aria-label="Edition">
        ${choice(route(active,true),'Morning<small>8:00 a.m.</small>',morning)}
        ${!editions.Closing?.length ? '' : choice(route(editions.Closing.some(item => item.topic === active) ? active : 'All',false),'Closing<small>4:30 p.m.</small>',!morning)}</nav>`
      : `<a class="read-brief" href="${route(active)}">Read the ${bitcoin ? 'Bitcoin' : 'full'} brief →</a>`}
    </div>
    ${full ? `<div class="brief-controls"><nav aria-label="Filter stories">${tabs}</nav>
      <span>${edition} edition · ${morning ? '8 a.m.' : '4:30 p.m.'} ET</span></div>` : ''}
    ${full ? `<div class="edition-context">${day!==dates[0]?'<strong>Archived edition</strong> · <a href="/brief/">Read the latest brief →</a><br>':''}Reporting reflects ${briefDate}. “Why it matters” is our interpretation. <a href="/editorial.html">How we cover money</a></div>` : ''}
    ${display.map(story).join('')}
    ${full && !morning ? '<a class="morning-link" href="?edition=morning">Read the morning stories →</a>' : ''}
    ${full && !archive ? featuredTool() : ''}`;
  if (full) {
    if (archive) brief.innerHTML = `<div class="brief-head"><div><div class="dateline">The Daily Brief</div>
      <h1>Story <em>archive</em></h1></div><a class="read-brief" href="/brief/">Latest edition →</a></div>`;
    else brief.querySelector('.brief-controls').insertAdjacentHTML('beforeend', '<a class="archive-link" href="/brief/archive/">Search archive →</a>');
    brief.insertAdjacentHTML('beforeend', `<section class="archive-panel" id="archive">
      ${archive ? '' : '<h2>Previous editions</h2>'}
      <form role="search">
        <label>Search stories<input type="search" placeholder="Try “savings” or “bitcoin”"></label>
        <label>Date<select name="date"><option value="">All dates</option>${dates.map(date => `<option value="${date}">${formatDate(date)}</option>`).join('')}</select></label>
        <label>Topic<select name="topic"><option value="">All topics</option><option>Personal finance</option><option>Bitcoin</option></select></label>
        <button type="reset">Clear</button>
      </form>
      <p role="status"></p><div class="results"></div></section>`);
    const form = brief.querySelector('.archive-panel form');
    const search = form.querySelector('input');
    const normalize = text => text.toLowerCase().replace(/[()’',]/g,'');
    function render() {
      const terms = normalize(search.value.trim()).split(/\s+/);
      const unique = new Set();
      const browsing = !archive && !search.value.trim() && !form.date.value && !form.topic.value;
      const matches = entries.filter(({item,date}) => {
        if (browsing && date >= day) return false;
        if (form.date.value && date !== form.date.value) return false;
        if (form.topic.value && item.topic !== form.topic.value) return false;
        const text = normalize([item.topic,item.label,item.headline,item.summary,item.takeaway,item.source,item.extraSource].join(' '));
        if (!terms.every(term => text.includes(term)) || unique.has(item.headline)) return false;
        unique.add(item.headline);
        return true;
      });
      brief.querySelector('.archive-panel [role=status]').textContent = browsing && !matches.length ? 'This is the earliest edition. Search above to explore all dates.' : matches.length ?
        matches.length + (matches.length === 1 ? ' story' : ' stories') : 'No matches. Try another keyword or clear the filters.';
      const resultDates = browsing ? dates.filter(date => date < day).slice(0,3) : dates;
      brief.querySelector('.results').innerHTML = resultDates.map(date => {
        const rows = matches.filter(entry => entry.date === date);
        if (!rows.length) return '';
        return `<h3><a href="/brief/${date}/">${formatDate(date)}</a></h3>
          ${rows.map(({item,period}) => `<a class="result" href="${permalink(item)}"><span>${period} · ${item.label || item.topic}</span><strong>${item.headline}</strong><span aria-hidden="true">→</span></a>`).join('')}`;
      }).join('');
    }
    form.onsubmit = event => event.preventDefault();
    form.oninput = render;
    form.onreset = () => requestAnimationFrame(render);
    render();
    if(archive)brief.insertAdjacentHTML('beforeend', signup);
    if(brief.querySelector('[data-long-game]')){
      const css=document.createElement('link'),js=document.createElement('script');
      css.rel='stylesheet';css.href='/assets/reader.css?v=1';
      js.src='/assets/reader.js?v=1';
      document.head.append(css,js);
    }
  }
  const target = document.getElementById(location.hash.slice(1));
  if (target && brief.contains(target)) target.scrollIntoView();
})();
