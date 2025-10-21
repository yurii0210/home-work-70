const mongoose = require('mongoose');

const ArticleSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Назва статті обов\'язкова.'],
        trim: true,
    },
    author: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: [true, 'Автор статті обов\'язковий.'],
    },
    content: {
        type: String,
        required: [true, 'Вміст статті обов\'язковий.']
    },
    category: {
        type: String,
        enum: ['Tech', 'News', 'Lifestyle', 'Other'],
        default: 'Other',
    },
    tags: [String],
    image: {
        type: String,
        match: [/^https?:\/\/.+\..+/, 'Будь ласка, введіть дійсний URL для зображення.'],
    }
}, {
    timestamps: true
});

// Індексація для швидкого пошуку
ArticleSchema.index({ title: 'text', content: 'text', category: 1 });

module.exports = mongoose.model('Article', ArticleSchema);
