const form = document.getElementById('bmi-form');
const errorEl = document.getElementById('error');
const resultEl = document.getElementById('result');
const valueEl = document.getElementById('bmi-value');
const textEl = document.getElementById('bmi-text');
const weightEl = document.getElementById('weight');
const heightEl = document.getElementById('height');

function showError(message, fields = []) {
  errorEl.textContent = message;
  errorEl.hidden = false;
  resultEl.hidden = true;
  [weightEl, heightEl].forEach((el) => el.classList.toggle('invalid', fields.includes(el)));
}

function clearError() {
  errorEl.hidden = true;
  [weightEl, heightEl].forEach((el) => el.classList.remove('invalid'));
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearError();

  const weight = parseFloat(weightEl.value);
  const height = parseFloat(heightEl.value);

  // Проверка на клиенте (сервер проверяет ещё раз)
  const bad = [];
  if (!(weight > 0)) bad.push(weightEl);
  if (!(height > 0)) bad.push(heightEl);
  if (bad.length) {
    showError('Вес и рост должны быть положительными числами.', bad);
    return;
  }

  try {
    const response = await fetch('/calculate-bmi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ weight, height }),
    });
    const data = await response.json();

    if (!response.ok) {
      showError(data.error || 'Не удалось выполнить расчёт.');
      return;
    }

    valueEl.textContent = `ИМТ: ${data.bmi}`;
    textEl.textContent = data.message;
    resultEl.className = `result ${data.category}`;
    resultEl.hidden = false;
  } catch (err) {
    showError('Сервер недоступен. Попробуйте ещё раз.');
  }
});
