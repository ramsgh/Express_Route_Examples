/**
 * config/db.js - Handles Configuration & Simulated DB Connection
 */
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 27017,
  name: process.env.DB_NAME || 'ecommerce_db'
};

console.log(`🔌 [Config] Initialized database config for ${dbConfig.name}`);

module.exports = dbConfig;
