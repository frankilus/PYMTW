(() => {
  const menu = document.querySelector('.pymenu');
  const topbar = menu.closest('.pytop');
  const links = topbar.querySelector('.pylinks');
  if (links && !links.querySelector('.my-pymtw')) {
    const account = document.createElement('a');
    account.href = 'https://pymtw-household.vercel.app/my/';
    account.className = 'my-pymtw';
    account.textContent = 'My PYMTW';
    links.insertBefore(account, links.querySelector('.pycontact'));
  }
  const setOpen = open => {
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close' : 'Menu';
  };
  menu.classList.add('ready');
  menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!topbar.contains(event.target) || event.target.closest('a')) setOpen(false);
  });
  topbar.addEventListener('focusout', event => {
    if (event.relatedTarget && !topbar.contains(event.relatedTarget)) setOpen(false);
  });
})();
