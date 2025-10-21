const Article = require('../models/Article');
const asyncHandler = fn => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// GET /api/articles
exports.getArticles = asyncHandler(async (req, res) => {
    const articles = await Article.find().populate('author', 'name email avatar'); 
    res.status(200).json({ success: true, count: articles.length, data: articles });
});

// POST /api/articles
exports.createArticle = asyncHandler(async (req, res) => {
    req.body.author = req.user._id; 
    const newArticle = await Article.create(req.body);
    res.status(201).json({ success: true, data: newArticle });
});

// GET /api/articles/:id
exports.getArticle = asyncHandler(async (req, res) => {
    const article = await Article.findById(req.params.id).populate('author', 'name email avatar');
    if (!article) return res.status(404).json({ success: false, error: 'Статтю не знайдено.' });
    res.status(200).json({ success: true, data: article });
});

// PUT /api/articles/:id
exports.updateArticle = asyncHandler(async (req, res) => {
    let article = await Article.findById(req.params.id);
    if (!article) return res.status(404).json({ success: false, error: 'Статтю не знайдено.' });

    // Перевірка авторства
    if (article.author.toString() !== req.user._id.toString()) {
        return res.status(401).json({ success: false, error: 'Ви не є автором цієї статті.' });
    }

    // Оновлюємо тільки дозволені поля
    const updateFields = {
        title: req.body.title,
        content: req.body.content,
        tags: req.body.tags,
    };

    article = await Article.findByIdAndUpdate(req.params.id, updateFields, {
        new: true,
        runValidators: true,
    });

    res.status(200).json({ success: true, data: article });
});

// DELETE /api/articles/:id
exports.deleteArticle = asyncHandler(async (req, res) => {
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).json({ success: false, error: 'Статтю не знайдено для видалення.' });

    // Перевірка авторства
    if (article.author.toString() !== req.user._id.toString()) {
        return res.status(401).json({ success: false, error: 'Ви не є автором цієї статті.' });
    }

    await article.deleteOne(); 

    res.status(200).json({ success: true, data: {}, message: 'Статтю успішно видалено.' });
});
