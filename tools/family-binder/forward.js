(() => {
  const section = ['#sample', '#options', '#restore'].includes(location.hash) ? location.hash : '';
  location.replace(document.getElementById('continue').href + section);
})();
