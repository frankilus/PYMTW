const interest = document.getElementById('co-format');
const offer = new URLSearchParams(location.search).get('offer');
if (['transition', 'licensing'].includes(offer)) {
  const choice = interest.querySelector('[value="' + offer + '"]');
  interest.value = choice.value;
  document.querySelector('#inquiry h2').textContent = offer === 'transition'
    ? 'Request a workshop date' : 'Request a calculator demo';
}
interest.form.addEventListener('submit', () => {
  interest.form.elements.subject.value = 'PYMTW business inquiry: ' + interest.selectedOptions[0].textContent;
}, true);
