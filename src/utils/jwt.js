const jwt = require('jsonwebtoken');
const env = require('../config/env');

/**
 * Generate JWT token
 * @param {string} userId - User ID
 * @param {string} role - User role (admin or user)
 * @returns {string} JWT token
 */
const generateToken = (userId, role) => {
  return jwt.sign(
    { 
      id: userId,
      role: role 
    },
    env.jwtSecret,
    { expiresIn: env.jwtExpire }
  );
};

/**
 * Verify JWT token
 * @param {string} token - JWT token
 * @returns {object} Decoded token payload
 */
const verifyToken = (token) => {
  try {
    return jwt.verify(token, env.jwtSecret);
  } catch (error) {
    throw new Error('Invalid token');
  }
};

module.exports = {
  generateToken,
  verifyToken
};
