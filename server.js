const express = require('express');
const path = require('path');
const bmiRoutes = require('./routes/bmi');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware: разбор JSON и данных форм, раздача статики (CSS/JS)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', bmiRoutes);

// 404
app.use((req, res) => {
  res.status(404).send('Страница не найдена');
});

app.listen(PORT, () => {
  console.log(`BMI calculator: http://localhost:${PORT}`);
});
