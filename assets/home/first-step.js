(() => {
  const help = document.querySelector('#plain-help');
  const widget = document.querySelector('pymtw-ask')?.shadowRoot;
  const launcher = widget?.getElementById('open');
  if (launcher) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = help.textContent;
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-label', 'AI guidance — open Ask PYMTW');
    button.onclick = () => {
      launcher.click();
      widget.querySelector('dialog[open]')?.addEventListener('close', () => button.focus({preventScroll:true}), {once:true});
    };
    help.replaceWith(button);
    // Keep the dialog available through the inline button. Only tuck away its floating launcher.
    if ('IntersectionObserver' in window) {
      const small = matchMedia('(max-width: 740px)');
      let inlineVisible = false, overSample = false;
      const sync = () => {
        launcher.style.display = small.matches && (inlineVisible || overSample) && !launcher.matches(':focus') ? 'none' : '';
      };
      new IntersectionObserver(([entry]) => {
        inlineVisible = entry.isIntersecting;
        sync();
      }, {rootMargin:'-68px 0px 0px'}).observe(button);
      let overlap;
      function measure() {
        overlap?.disconnect();
        overlap = new IntersectionObserver(([entry]) => {
          overSample = entry.isIntersecting;
          sync();
        }, {rootMargin: '-' + Math.max(0, innerHeight - 76) + 'px 0px 0px'});
        overlap.observe(document.querySelector('.look-goal'));
      }
      measure();
      window.addEventListener('resize', measure);
      launcher.addEventListener('blur', sync);
    }
  }
  const section = document.querySelector('.first-look');
  const toggle = section.querySelector('button');
  const summary = section.querySelector('.look-summary');
  const initial = summary.textContent;
  const meter = section.querySelector('[role=meter]');
  toggle.hidden = false;
  toggle.onclick = () => {
    const added = toggle.getAttribute('aria-pressed') !== 'true';
    const total = added ? 300 : 280;
    toggle.setAttribute('aria-pressed', String(added));
    toggle.textContent = added ? 'Undo $20' : 'What if I add $20?';
    section.querySelector('b').textContent = '$' + total;
    meter.setAttribute('aria-valuenow', total);
    meter.style.setProperty('--amount', total / 400 * 100 + '%');
    summary.textContent = added ? 'You’d reach $300. Four more paydays at $25 each would get you to your $400 goal.' : initial;
    section.querySelector('.look-status').textContent = '$' + total + ' of $400. ' + summary.textContent;
  };
})();
