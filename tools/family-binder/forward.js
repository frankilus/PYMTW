(() => {
  const section = /^#via-(home|directory|runway|drawdown|drawdown-guide|reset)(-video)?(-sample)?$/.test(location.hash) || ['#sample', '#options', '#restore'].includes(location.hash) ? location.hash : '';
  location.replace(document.getElementById('continue').href + section);
})();
