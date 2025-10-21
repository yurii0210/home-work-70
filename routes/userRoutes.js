const express = require('express');
const mongoose = require('mongoose');
const { getUsers, getUser, updateUser, deleteUser, loginUser } = require('../controllers/userController');
const { isAuthenticated } = require('../middleware/auth');
const router = express.Router();

// Middleware для перевірки ObjectId
const validateObjectId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ success: false, error: 'Некоректний ID користувача.' });
  }
  next();
};

// POST /api/users/login
router.post('/login', loginUser);

// GET /api/users
router.route('/')
    .get(getUsers);

// GET/PUT/DELETE /api/users/:id
router.route('/:id')
    .get(validateObjectId, getUser)
    .put(isAuthenticated, validateObjectId, updateUser)
    .delete(isAuthenticated, validateObjectId, deleteUser);

module.exports = router;
