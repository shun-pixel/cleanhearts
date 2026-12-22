const calculator = document.querySelector('.calc');
if (calculator) {
  const [standard, automatic] = calculator.querySelectorAll('select');
  const total = calculator.querySelector('output b');
  const useCounts = calculator.querySelector('#use-counts');
  const message = document.querySelector('#message');
  const note = document.querySelector('#quote-note');
  const defaultUnits = '一般の壁掛け2台';
  const canPrepare = useCounts && note && message?.defaultValue.includes(defaultUnits);
  let lastExample = message?.defaultValue;

  function selectedUnits() {
    const units = [];
    if (Number(standard.value)) units.push(`一般の壁掛け${standard.value}台`);
    if (Number(automatic.value)) units.push(`お掃除機能付き${automatic.value}台`);
    return units.join('と');
  }

  function updatePrice() {
    const regular = Number(standard.value);
    const special = Number(automatic.value);
    const discount = Math.max(0, regular + special - 1) * 2000;
    const amount = regular * 9980 + special * 18700 - discount;
    total.textContent = amount ? amount.toLocaleString('ja-JP') + '円' : '台数を選択';
    if (!canPrepare) return;
    useCounts.disabled = !amount;
    const units = selectedUnits();
    note.textContent = units && message.value !== message.defaultValue.replace(defaultUnits, units)
      ? '計算欄では' + units + 'を選択中です。コピー前に相談文の台数をご確認ください。'
      : '';
  }
  function prepareMessage() {
    const units = selectedUnits();
    if (!units) return;
    if (message.value === lastExample) {
      lastExample = message.defaultValue.replace(defaultUnits, units);
      message.value = lastExample;
      document.querySelector('#status').textContent = '';
      note.textContent = '相談例に' + units + 'を反映しました。';
    } else {
      note.textContent = '編集中の文章を残しました。選んだ台数は' + units + 'です。相談文の台数をご確認ください。';
    }
    message.focus({preventScroll: true});
    message.scrollIntoView({block: 'center'});
  }
  if (canPrepare) {
    useCounts.hidden = false;
    useCounts.addEventListener('click', prepareMessage);
    message.addEventListener('input', () => {
      note.textContent = '';
      document.querySelector('#status').textContent = '';
    });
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
