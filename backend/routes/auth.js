const express = require('express');
const router = express.Router();
const { signup, login, verifyOTP, forgotPassword, resetPassword } = require('../controllers/authController');

// Signup
router.post('/signup', signup);

// Login (Step 1: Generate OTP)
router.post('/login', login);

// Verify OTP (Step 2: Issue Token)
router.post('/verify-otp', verifyOTP);

// Forgot Password
router.post('/forgot-password', forgotPassword);

// Reset Password
router.post('/reset-password', resetPassword);

module.exports = router;
