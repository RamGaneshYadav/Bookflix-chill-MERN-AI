const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const validator = require('../middleware/validate.middleware');
const { authLimiter } = require('../middleware/rateLimiter.middleware');
const { registerSchema, loginSchema, resetPasswordSchema, verifyEmailSchema } = require('../validators/auth.validator');

router.post('/register', authLimiter, validator(registerSchema), authController.register);
router.post('/login', authLimiter, validator(loginSchema), authController.login);
router.post('/refresh-token', authController.refreshToken);
router.post('/logout', authController.logout);
router.post('/verify-email', validator(verifyEmailSchema), authController.verifyEmail);
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password', validator(resetPasswordSchema), authController.resetPassword);

module.exports = router;
