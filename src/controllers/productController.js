/**
 * controllers/productController.js - Business Logic Handler
 */
const { sendSuccess, sendError } = require('../utils/responseFormatter');

// Simulated Database Data
let products = [
  { id: 1, name: 'Mechanical Keyboard', price: 85, stock: 12 },
  { id: 2, name: 'Ergonomic Mouse', price: 45, stock: 20 }
];

// 1. Get All Products
const getAllProducts = (req, res) => {
  sendSuccess(res, 200, 'Products retrieved successfully', products);
};

// 2. Get Single Product By ID
const getProductById = (req, res) => {
  const productId = parseInt(req.params.id);
  const product = products.find(p => p.id === productId);

  if (!product) {
    return sendError(res, 404, `Product with ID ${productId} not found`);
  }

  sendSuccess(res, 200, 'Product details fetched', product);
};

// 3. Create New Product
const createProduct = (req, res) => {
  const { name, price, stock } = req.body;

  if (!name || price === undefined) {
    return sendError(res, 400, 'Name and price are required fields');
  }

  const newProduct = {
    id: products.length + 1,
    name,
    price: parseFloat(price),
    stock: stock ? parseInt(stock) : 0
  };

  products.push(newProduct);
  sendSuccess(res, 201, 'Product created successfully', newProduct);
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct
};
