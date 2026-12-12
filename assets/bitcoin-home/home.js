const paths = {
  "understand": {
    "title": "How Bitcoin works",
    "description": "Start with a short introduction, read the original paper or watch a video.",
    "lessons": [
      [
        "Bitcoin for beginners",
        "What Bitcoin is, how transactions work and why people use it.",
        "start-here.html"
      ],
      [
        "The Bitcoin whitepaper",
        "Read the original proposal with plain-language explanations.",
        "whitepaper.html"
      ],
      [
        "Watch and learn",
        "Browse videos about Bitcoin, from the basics to deeper questions.",
        "videos.html"
      ]
    ]
  },
  "evaluate": {
    "title": "Weigh the trade-offs",
    "description": "Consider your other financial priorities and what holding Bitcoin would involve.",
    "lessons": [
      [
        "Take the money checkup",
        "Review your everyday financial priorities in two minutes.",
        "tools/checkup/"
      ],
      [
        "Keeping Bitcoin on an exchange",
        "Learn who controls the keys and what that means for access to your funds.",
        "bitcoin-on-exchange.html"
      ],
      [
        "Try the recurring purchase calculator",
        "Explore how regular purchases work using example prices.",
        "dca.html"
      ]
    ]
  },
  "protect": {
    "title": "Protect what you own",
    "description": "Review access and recovery. Keep private keys and recovery words offline and out of this website.",
    "lessons": [
      [
        "Build a security plan",
        "Review how you hold Bitcoin and plan for recovery.",
        "bitcoin/security/"
      ],
      [
        "Compare hardware wallets",
        "Explore different approaches to storing keys.",
        "compare-hardware-wallets.html"
      ],
      [
        "Check security updates",
        "Find current advisory links for COLDCARD owners.",
        "compare-coldcard-trezor-bitbox.html"
      ],
      [
        "Sharing control",
        "Compare collaborative custody and multisignature arrangements.",
        "compare-collaborative-vs-multisig.html"
      ],
      [
        "Bitcoin Household Plan",
        "Help your family find records and contacts. Free to build, with a one-time $29 fee to print or save a PDF.",
        "tools/bitcoin-household-plan/"
      ]
    ]
  }
};

const legacyIds = new Set(["btc-price-bar", "btc-price-value", "btc-price-change", "btc-change-arrow", "btc-change-value", "btc-market-cap", "btc-volume", "btc-price-updated", "particle-canvas", "navbar", "nav-links", "nav-toggle", "hero", "assessment-band", "pathways", "why-bitcoin", "getting-started", "edu-books", "edu-podcasts", "edu-articles", "edu-mobile-wallets", "edu-hardware-wallets", "edu-multisig", "edu-exchanges", "edu-dca-tools", "edu-buying-guides", "edu-self-custody", "edu-seed-phrase", "edu-cold-storage", "resources", "resources-grid", "learn", "quiz-container", "quiz-progress-bar", "quiz-difficulty-badge", "quiz-counter", "quiz-question", "quiz-options", "quiz-feedback", "quiz-next", "quiz-score", "featured-programs", "testimonials", "faq", "subscribe-modal", "subscribe-modal-close"]);

(function () {
  'use strict';
  const detail = document.getElementById('path-detail');
  function currentHash() {
    try { return decodeURIComponent(location.hash.slice(1)); } catch (_) { return ''; }
  }
  function routeLegacyFragment() {
    const id = currentHash();
    if (!legacyIds.has(id)) return false;
    location.replace('/bitcoin/explore/' + location.search + location.hash);
    return true;
  }
  if (routeLegacyFragment()) return;

  // Real links remain useful with scripts disabled; enhance them to disclosures.
  document.querySelectorAll('a[data-path]').forEach(link => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = link.className;
    button.id = link.id;
    button.dataset.path = link.dataset.path;
    button.setAttribute('aria-controls', 'path-detail');
    button.innerHTML = link.innerHTML;
    link.replaceWith(button);
  });
  const resetLink = document.getElementById('start-simple');
  const reset = document.createElement('button');
  reset.type = 'button'; reset.id = resetLink.id; reset.append(...resetLink.childNodes);
  resetLink.replaceWith(reset);

  function selectPath(name, focus) {
    const data = paths[name];
    document.querySelectorAll('[data-path]').forEach(button => {
      const selected = button.dataset.path === name;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-expanded', String(selected));
    });
    document.getElementById('detail-title').textContent = data.title;
    document.getElementById('detail-description').textContent = data.description;
    const lessons = document.getElementById('lessons');
    lessons.replaceChildren();
    data.lessons.forEach((item, i) => {
      const link = document.createElement('a');
      link.className = 'lesson'; link.href = '/' + item[2];
      const number = document.createElement('span'); number.className = 'lesson-number'; number.setAttribute('aria-hidden','true'); number.textContent = '0' + (i + 1);
      const copy = document.createElement('div');
      const title = document.createElement('h3'); title.textContent = item[0];
      const description = document.createElement('p'); description.textContent = item[1];
      const action = document.createElement('span'); action.className = 'arrow'; action.setAttribute('aria-hidden','true'); action.textContent = '→';
      copy.append(title, description); link.append(number, copy, action); lessons.append(link);
    });
    if (focus) {
      detail.focus({preventScroll:true});
      const pathsSection = document.getElementById('paths');
      const rect = pathsSection.getBoundingClientRect();
      if (rect.top < 0 || rect.top > innerHeight * 0.32) {
        pathsSection.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',block:'start'});
      }
    }
  }
  function choose(name) {
    if (currentHash() !== name) history.pushState(null, '', '#' + name);
    selectPath(name, true);
  }
  document.querySelectorAll('[data-path]').forEach(button => button.addEventListener('click', () => choose(button.dataset.path)));
  reset.addEventListener('click', () => choose('understand'));
  window.addEventListener('hashchange', () => {
    if (routeLegacyFragment()) return;
    if (Object.hasOwn(paths, currentHash())) selectPath(currentHash(), false);
    else if (!location.hash) selectPath('understand', false);
  });
  selectPath(Object.hasOwn(paths, currentHash()) ? currentHash() : 'understand', false);
})();
