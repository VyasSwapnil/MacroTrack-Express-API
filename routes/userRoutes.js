const express = require('express');
const userController = require('../controllers/userController');

const router = express.Router();

// POST: /api/users
router.post('/', userController.createUser);

// GET: /api/users
router.get('/', userController.getUsers);

// POST: /api/users/weights
router.post('/weights', userController.saveWeight);

module.exports = router;