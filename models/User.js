const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Ім\'я обов\'язкове.'],
        trim: true,
    },
    email: {
        type: String,
        required: [true, 'Email обов\'язковий.'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/.+@.+\..+/, 'Будь ласка, введіть дійсний email.'],
    },
    password: {
        type: String,
        required: [true, 'Пароль обов\'язковий.'],
        minlength: [6, 'Пароль повинен бути не менше 6 символів.'],
        select: false,
    },
    age: { type: Number, min: [0, 'Вік не може бути від’ємним'] },
    position: String,
    avatar: { type: String, default: '/images/default-avatar.jpg' },
    bio: String,
    resetToken: String,
    resetTokenExpiration: Date,
}, {
    timestamps: true
});


module.exports = mongoose.model('User', UserSchema);
