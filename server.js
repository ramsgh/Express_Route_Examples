/**
 * Day 33: Main Express Application Entry Point
 */
require('dotenv').config(); // Load environment variables from .env
const express = require('express');
const productRoutes = require('./src/routes/productRoutes');
const loggerMiddleware = require('./src/middleware/loggerMiddleware');

const app = express();
const PORT = process.env.PORT || 3000;
const API_PREFIX = process.env.API_PREFIX || '/api/v1';

// Built-in & Custom Middleware
app.use(express.json());
app.use(loggerMiddleware);

// Mount Modular Routes
app.use(`${API_PREFIX}/products`, productRoutes);

// Root Healthcheck Route
app.get('/', (req, res) => {
  res.json({
    app: process.env.APP_NAME,
    status: 'Running',
    environment: process.env.NODE_ENV
  });
});

app.listen(PORT, () => {
  console.log(`🚀 [${process.env.APP_NAME}] running on http://localhost:${PORT}`);
});
