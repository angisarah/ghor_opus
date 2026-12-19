// get-involved.html — donation amount picker.
(function () {
  'use strict';
  const { SITE, t } = window.GHOR;
  const form = document.getElementById('donateForm');
  const btn = document.getElementById('donateBtn');
  const custom = document.getElementById('customAmount');
  const note = document.getElementById('donateNote');
  let freq = 'once';
  let amount = 50;

  const fmt = n => '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2 });
  const update = () => {
    btn.textContent = amount ? t(freq === 'monthly' ? 'Donate {amount} / month' : 'Donate {amount}', { amount: fmt(amount) }) : t('Donate');
  };

  form.querySelectorAll('[data-freq]').forEach(b => b.addEventListener('click', () => {
    freq = b.dataset.freq;
    form.querySelectorAll('[data-freq]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    update();
  }));

  form.querySelectorAll('[data-amount]').forEach(b => b.addEventListener('click', () => {
    amount = Number(b.dataset.amount);
    custom.value = '';
    form.querySelectorAll('[data-amount]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    update();
  }));

  custom.addEventListener('input', () => {
    custom.value = custom.value.replace(/[^0-9.]/g, '');
    const v = parseFloat(custom.value);
    amount = v > 0 && v < 1e7 ? v : 0;
    form.querySelectorAll('[data-amount]').forEach(x => x.setAttribute('aria-pressed', 'false'));
    update();
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!amount) {
      note.textContent = t('Please choose or enter an amount.');
      return;
    }
    if (SITE.donateUrl) {
      window.open(SITE.donateUrl, '_blank', 'noopener');
      return;
    }
    const subject = `Donation pledge: ${fmt(amount)}${freq === 'monthly' ? ' monthly' : ''}`;
    const body = `Hello GHOR team,\n\nI would like to give ${fmt(amount)}${freq === 'monthly' ? ' every month' : ''}. ` +
      'Please send me the details for making my donation.\n\nThank you!';
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.textContent = t('Opening your email app — our team will reply with how to complete your gift.');
    note.className = 'form-note ok';
  });

  update();
})();
