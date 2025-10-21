const express = require('express');
const mongoose = require('mongoose');
const { getArticles, getArticle, createArticle, updateArticle, deleteArticle } = require('../controllers/articleController');
const { isAuthenticated } = require('../middleware/auth');
const router = express.Router();

// Middleware для перевірки ObjectId
const validateObjectId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ success: false, error: 'Некоректний ID.' });
  }
  next();
};

// GET /api/articles, POST /api/articles
router.route('/')
    .get(getArticles)
    .post(isAuthenticated, createArticle);

// GET/PUT/DELETE /api/articles/:id
router.route('/:id')
    .get(validateObjectId, getArticle)
    .put(isAuthenticated, validateObjectId, updateArticle)
    .delete(isAuthenticated, validateObjectId, deleteArticle);

module.exports = router;
