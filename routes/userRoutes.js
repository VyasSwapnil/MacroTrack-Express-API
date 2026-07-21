const express = require('express');
const userController = require('../controllers/userController');
const { validateWeightInput } = require('../validators/userValidator');

const router = express.Router();

// POST: /api/users
router.post('/', userController.createUser);

// GET: /api/users
router.get('/', userController.getUsers);

// POST: /api/users/weights
router.post('/weights', validateWeightInput, userController.saveWeight);

module.exports = router;