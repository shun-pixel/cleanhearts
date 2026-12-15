const calculator = document.querySelector('.calc');
if (calculator) {
  const [standard, automatic] = calculator.querySelectorAll('select');
  const total = calculator.querySelector('output b');
  function updatePrice() {
    const regular = Number(standard.value);
    const special = Number(automatic.value);
    const discount = Math.max(0, regular + special - 1) * 2000;
    const amount = regular * 9980 + special * 18700 - discount;
    total.textContent = amount ? amount.toLocaleString('ja-JP') + '円' : '台数を選択';
  }
  calculator.hidden = false;
  calculator.addEventListener('change', updatePrice);
  window.addEventListener('pageshow', updatePrice);
  updatePrice();
}

const copyButton = document.querySelector('#copy');
copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  const message = document.querySelector('#message');
  const status = document.querySelector('#status');
  try {
    await navigator.clipboard.writeText(message.value);
    status.textContent = 'コピーしました。LINEのトークに貼り付けてお使いください。';
  } catch {
    message.select();
    status.textContent = '選択した文章をコピーしてください。';
  }
});

document.addEventListener('click', event => {
  const link = event.target.closest('a[href]');
  if (!link || typeof gtag !== 'function') return;
  const url = link.getAttribute('href');
  const action = url.startsWith('https://lin.ee/') ? 'line_click' : url.startsWith('tel:') ? 'phone_click' : '';
  if (action) gtag('event', action, {link_url: url, link_text: link.textContent.trim()});
});
