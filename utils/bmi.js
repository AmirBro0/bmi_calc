// Чистые функции расчёта — легко тестировать и объяснять на защите.

function calculateBmi(weightKg, heightM) {
  return weightKg / (heightM * heightM);
}

// Границы заданы через "<", чтобы не оставалось "дыр" (например 24.95),
// которые есть в тексте задания (24.9 -> 25, 29.9 -> 30).
function getCategory(bmi) {
  if (bmi < 18.5) return { key: 'underweight', label: 'Недостаточный вес' };
  if (bmi < 25) return { key: 'normal', label: 'Нормальный вес' };
  if (bmi < 30) return { key: 'overweight', label: 'Избыточный вес' };
  return { key: 'obese', label: 'Ожирение' };
}

module.exports = { calculateBmi, getCategory };
