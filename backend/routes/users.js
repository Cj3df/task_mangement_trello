const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getUsers, getMe, changePassword, updateTheme, updateProfile } = require('../controllers/userController');

// Get all users
router.get('/', auth, getUsers);

// Get current user
router.get('/me', auth, getMe);

// Change password
router.put('/password', auth, changePassword);

// Update theme
router.put('/theme', auth, updateTheme);

// Update profile
router.put('/profile', auth, updateProfile);

module.exports = router;
