const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: 'Too many authentication requests from this IP, please try again after 15 minutes',
});

module.exports = { authLimiter };
