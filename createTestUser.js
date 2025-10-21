const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User'); // шлях до твоєї моделі User

// Підключення до MongoDB
const mongoURI = 'mongodb+srv://uriy0210:Madeta2025_@cluster0.etb7pyd.mongodb.net/template-engines?retryWrites=true&w=majority';

mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

(async () => {
  try {
    const email = 'klava@gmail.com';
    const password = '123456'; // пароль для логіну

    // Хешуємо пароль
    const hashedPassword = await bcrypt.hash(password, 10);

    // Створюємо користувача
    const user = new User({
      name: 'Test User',
      email,
      password: hashedPassword,
      age: 30,
      position: 'Tester',
      bio: 'Тестовий користувач'
    });

    await user.save();
    console.log('Test user created successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error creating test user:', error);
    process.exit(1);
  }
})();
