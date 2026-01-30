const express = require('express');
const router = express.Router();
const { registerAdmin, loginAdmin } = require('../../controllers/admin/authController');
const { registerValidation, loginValidation, validate } = require('../../middleware/validators');

// @route   POST /api/admin/auth/register
// @desc    Register new admin
// @access  Public (should be restricted in production)
router.post('/register', registerValidation, validate, registerAdmin);

// @route   POST /api/admin/auth/login
// @desc    Admin login
// @access  Public
router.post('/login', loginValidation, validate, loginAdmin);

module.exports = router;
