(() => {
  const section = /^#via-(home|directory|runway|drawdown|drawdown-guide)(-video)?$/.test(location.hash) || ['#sample', '#options', '#restore'].includes(location.hash) ? location.hash : '';
  location.replace(document.getElementById('continue').href + section);
})();
