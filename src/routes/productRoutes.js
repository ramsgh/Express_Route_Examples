/**
 * routes/productRoutes.js - Modular Router
 */
const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Map HTTP verbs & URLs to Controller methods
router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);
router.post('/', productController.createProduct);

module.exports = router;
