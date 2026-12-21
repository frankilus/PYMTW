(() => {
  // Keep the story, primary actions and sample clear of floating widgets on phones.
  const help = document.getElementById('plain-help');
  const widget = document.querySelector('pymtw-ask')?.shadowRoot;
  const launcher = widget?.getElementById('open');
  if (launcher && help) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'action-link ask-inline';
    button.textContent = help.textContent;
    button.setAttribute('aria-haspopup', 'dialog');
    button.onclick = () => {
      launcher.click();
      widget.querySelector('dialog[open]')?.addEventListener('close', () => button.focus({preventScroll:true}), {once:true});
    };
    help.replaceWith(button);
  }

  const section = document.querySelector('.first-look');
  if (!section?.querySelector('[data-outcome]')) return;
  const feedback = document.querySelector('pymtw-feedback')?.shadowRoot?.getElementById('tab');
  if ('IntersectionObserver' in window) {
    const narrow = matchMedia('(max-width: 740px)');
    const visible = new Set();
    const sync = () => {
      for (const control of [launcher, feedback]) {
        if (control) control.style.display = narrow.matches && visible.size && !control.matches(':focus') ? 'none' : '';
      }
    };
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      sync();
    }, {rootMargin:'-65px 0px 0px'});
    observer.observe(document.querySelector('.vista'));
    observer.observe(section);
    narrow.addEventListener('change', sync);
    launcher?.addEventListener('blur', sync);
    feedback?.addEventListener('blur', sync);
  }

  // Fictional alternatives share today's balance. They never accumulate or write to a plan.
  const actions = section.querySelector('.look-actions');
  const choices = actions.querySelectorAll('button');
  const summary = section.querySelector('.look-summary');
  const meter = section.querySelector('[role=meter]');
  const amount = section.querySelector('.look-amount b');
  const goal = Number(meter.getAttribute('aria-valuemax'));
  const today = Number(meter.getAttribute('aria-valuenow'));
  const result = summary.querySelector('strong');
  const note = summary.querySelector('span');
  const initial = {change:0, transfer:0, note:note.textContent};
  const checking = 900, rent = 900;
  const scenarios = {
    save: {change:20, transfer:20, note:'His fund reaches $300, but only $880 remains for $900 rent. Waiting for the deposit keeps rent covered.'},
    pause: {change:0, transfer:0, note:'Rent is covered and savings stay at $280. On Friday, check the deposit and upcoming bills before saving.'},
    tire: {change:-80, transfer:0, note:'His fund pays for an $80 tire and still holds $200. Rent stays covered.'}
  };
  choices.forEach(button => {
    button.onclick = () => {
      const selected = button.getAttribute('aria-pressed') !== 'true';
      const scenario = selected ? scenarios[button.dataset.outcome] : initial;
      const total = today + scenario.change;
      const afterRent = checking - scenario.transfer - rent;
      choices.forEach(choice => choice.setAttribute('aria-pressed', String(selected && choice === button)));
      amount.textContent = '$' + total;
      meter.setAttribute('aria-valuenow', total);
      meter.style.setProperty('--amount', total / goal * 100 + '%');
      summary.classList.toggle('short', afterRent < 0);
      result.textContent = afterRent < 0 ? '$' + -afterRent + ' short on rent' : '$' + afterRent + ' left after rent';
      note.textContent = scenario.note;
    };
  });
  actions.hidden = false;
})();
