const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');
const { protect, authorize } = require('../middleware/auth');
const { productValidation, productUpdateValidation, validate } = require('../middleware/validators');

// All routes are protected and require admin role

// @route   GET /api/products
// @desc    Get all products (with pagination and filters)
// @access  Private (Admin only)
router.get('/', protect, authorize('admin'), getAllProducts);

// @route   GET /api/products/:id
// @desc    Get single product
// @access  Private (Admin only)
router.get('/:id', protect, authorize('admin'), getProduct);

// @route   POST /api/products
// @desc    Create new product
// @access  Private (Admin only)
router.post('/', protect, authorize('admin'), productValidation, validate, createProduct);

// @route   PUT /api/products/:id
// @desc    Update product
// @access  Private (Admin only)
router.put('/:id', protect, authorize('admin'), productUpdateValidation, validate, updateProduct);

// @route   DELETE /api/products/:id
// @desc    Delete product (soft delete)
// @access  Private (Admin only)
router.delete('/:id', protect, authorize('admin'), deleteProduct);

module.exports = router;
