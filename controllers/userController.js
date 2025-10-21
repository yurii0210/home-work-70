const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Обгортка для асинхронних функцій
const asyncHandler = fn => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// ------------------- LOGIN -------------------
exports.loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    // Перевірка користувача
    const user = await User.findOne({ email });
    if (!user) {
        return res.status(401).json({ success: false, error: 'Невірний email або пароль.' });
    }

    // Перевірка пароля
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(401).json({ success: false, error: 'Невірний email або пароль.' });
    }

    // Генерація JWT
    const token = jwt.sign(
        { id: user._id, email: user.email },
        process.env.JWT_SECRET || 'secretkey',
        { expiresIn: '1d' }
    );

    res.status(200).json({
        success: true,
        token,
        data: {
            id: user._id,
            name: user.name,
            email: user.email,
        }
    });
});

// ------------------- GET ALL USERS -------------------
exports.getUsers = asyncHandler(async (req, res) => {
    const users = await User.find().select('-password');
    res.status(200).json({ success: true, count: users.length, data: users });
});

// ------------------- GET SINGLE USER -------------------
exports.getUser = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ success: false, error: 'Користувача не знайдено.' });
    res.status(200).json({ success: true, data: user });
});

// ------------------- UPDATE USER -------------------
exports.updateUser = asyncHandler(async (req, res) => {
    const updateFields = {
        name: req.body.name,
        age: req.body.age,
        position: req.body.position,
        bio: req.body.bio,
    };

    const user = await User.findByIdAndUpdate(req.params.id, updateFields, {
        new: true,
        runValidators: true,
    }).select('-password');

    if (!user) return res.status(404).json({ success: false, error: 'Користувача не знайдено для оновлення.' });

    res.status(200).json({ success: true, data: user });
});

// ------------------- DELETE USER -------------------
exports.deleteUser = asyncHandler(async (req, res) => {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) return res.status(404).json({ success: false, error: 'Користувача не знайдено для видалення.' });

    res.status(200).json({ success: true, message: 'Користувача видалено.', data: {} });
});

// ------------------- CREATE USER -------------------
// Якщо потрібно додати реєстрацію
exports.createUser = asyncHandler(async (req, res) => {
    const { name, email, password, age, position, bio } = req.body;

    if (!email || !password || !name) {
        return res.status(400).json({ success: false, error: 'Імʼя, email та пароль обовʼязкові.' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(400).json({ success: false, error: 'Користувач з таким email вже існує.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        age,
        position,
        bio,
    });

    res.status(201).json({
        success: true,
        data: {
            id: user._id,
            name: user.name,
            email: user.email,
        }
    });
});
