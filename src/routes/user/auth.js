const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserProfile } = require('../../controllers/user/authController');
const { registerValidation, loginValidation, validate } = require('../../middleware/validators');
const { protect } = require('../../middleware/auth');

// @route   POST /api/user/auth/register
// @desc    Register new user
// @access  Public
router.post('/register', registerValidation, validate, registerUser);

// @route   POST /api/user/auth/login
// @desc    User login
// @access  Public
router.post('/login', loginValidation, validate, loginUser);

// @route   GET /api/user/profile
// @desc    Get authenticated user profile
// @access  Private (User only)
router.get('/profile', protect, getUserProfile);

module.exports = router;
