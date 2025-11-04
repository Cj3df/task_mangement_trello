const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getUsers } = require('../controllers/userController');

// Get all users
router.get('/', auth, getUsers);

module.exports = router;
