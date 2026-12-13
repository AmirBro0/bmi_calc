// Возвращает { ok, weight, height, error }.
// Рост принимаем в сантиметрах и переводим в метры.
function validateInput(body) {
  const weight = Number(String(body.weight ?? '').replace(',', '.'));
  const heightCm = Number(String(body.height ?? '').replace(',', '.'));

  if (!Number.isFinite(weight) || !Number.isFinite(heightCm)) {
    return { ok: false, error: 'Введите вес и рост числами.' };
  }
  if (weight <= 0 || heightCm <= 0) {
    return { ok: false, error: 'Вес и рост должны быть положительными числами.' };
  }
  if (weight > 500 || heightCm > 300) {
    return { ok: false, error: 'Значения выглядят нереалистично. Проверьте вес (кг) и рост (см).' };
  }
  return { ok: true, weight, height: heightCm / 100 };
}

module.exports = { validateInput };
