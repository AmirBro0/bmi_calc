const express = require('express');
const path = require('path');
const { calculateBmi, getCategory } = require('../utils/bmi');
const { validateInput } = require('../utils/validate');

const router = express.Router();

// GET / — форма
router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'index.html'));
});

// POST /calculate-bmi — расчёт, ответ в JSON (страница показывает результат без перезагрузки)
router.post('/calculate-bmi', (req, res) => {
  const input = validateInput(req.body);
  if (!input.ok) {
    return res.status(400).json({ error: input.error });
  }

  const bmi = calculateBmi(input.weight, input.height);
  const category = getCategory(bmi);

  res.json({
    bmi: Number(bmi.toFixed(1)),
    category: category.key,
    message: category.label,
  });
});

module.exports = router;
