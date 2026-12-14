(() => {
 const now = new Date(), panel = document.querySelector('.year-feature');
 if (!panel || now < new Date(2027,2,1)) return;
 if (now.getFullYear()>2027){panel.hidden=true;return}
 const compact=panel.classList.contains('compact');
 panel.querySelector('h2').innerHTML=compact?'Track your <em>goals</em>':'How are your<br><em>goals coming along?</em>';
 panel.querySelector('.year-lead').textContent='Start a goal or update your progress. See how much is left for the rest of 2027.';
 panel.querySelector('.year-cta').firstChild.textContent='Open my goal tracker ';
})();
