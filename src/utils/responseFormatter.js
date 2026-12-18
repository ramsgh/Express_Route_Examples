/**
 * utils/responseFormatter.js - Utility for standardized API responses
 */
const sendSuccess = (res, statusCode, message, data) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data
  });
};

const sendError = (res, statusCode, message, errorDetails = null) => {
  return res.status(statusCode).json({
    success: false,
    message,
    error: errorDetails
  });
};

module.exports = { sendSuccess, sendError };
