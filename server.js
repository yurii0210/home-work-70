require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const userRoutes = require('./routes/userRoutes');
const articleRoutes = require('./routes/articleRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

// --- Підключення до MongoDB ---
connectDB();

// --- Middleware ---
app.use(express.json());
app.use(cors({ origin: process.env.CORS_ORIGIN, credentials: true }));

// --- Маршрути ---
app.use('/api/users', userRoutes);
app.use('/api/articles', articleRoutes);

// --- Глобальний обробник помилок ---
app.use((err, req, res, next) => {
  console.error(err.stack);
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(val => val.message);
    return res.status(400).json({ success: false, error: messages.join(', ') });
  }
  if (err.kind === 'ObjectId' || err.name === 'CastError') {
    return res.status(400).json({ success: false, error: 'Некоректний ідентифікатор ресурсу.' });
  }
  res.status(err.statusCode || 500).json({
    success: false,
    error: err.message || 'Помилка сервера',
  });
});

// --- Старт сервера ---
app.listen(PORT, () => console.log(`🚀 Сервер працює на порті ${PORT}`));
