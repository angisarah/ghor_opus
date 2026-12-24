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
    const vars = { amount: fmt(amount) };
    if (!amount) btn.textContent = t(SITE.donateUrl ? 'Donate' : 'Email my pledge');
    else if (SITE.donateUrl) btn.textContent = t(freq === 'monthly' ? 'Donate {amount} / month' : 'Donate {amount}', vars);
    else btn.textContent = t(freq === 'monthly' ? 'Email my pledge: {amount} a month' : 'Email my pledge: {amount}', vars);
    // Say what the button does before it is pressed
    note.textContent = SITE.donateUrl ? '' : t('This opens your email app with the message ready to send. You do not pay here: our team replies with how to give.');
    note.className = 'form-note';
    custom.removeAttribute('aria-invalid');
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
      note.textContent = t('Choose an amount above, or enter one in US dollars.');
      note.className = 'form-note err';
      custom.setAttribute('aria-invalid', 'true');
      custom.focus();
      return;
    }
    if (SITE.donateUrl) {
      window.open(SITE.donateUrl, '_blank', 'noopener');
      return;
    }
    const subject = `Donation pledge: ${fmt(amount)}${freq === 'monthly' ? ' monthly' : ''}`;
    const body = `Hello GHR team,\n\nI would like to give ${fmt(amount)}${freq === 'monthly' ? ' every month' : ''}. ` +
      'Please send me the details for making my donation.\n\nThank you!';
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.textContent = t('Your email app should open now. If it does not, write to {email}.', { email: SITE.email });
  });

  update();
})();
