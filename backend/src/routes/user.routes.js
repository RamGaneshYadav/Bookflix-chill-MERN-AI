const express = require('express');
const multer = require('multer');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { authenticate } = require('../middleware/auth.middleware');

const upload = multer({ dest: 'tmp/uploads/', limits: { fileSize: 5 * 1024 * 1024 } });

router.get('/profile', authenticate, userController.getProfile);
router.put('/profile', authenticate, userController.updateProfile);
router.post('/avatar', authenticate, upload.single('avatar'), userController.uploadAvatar);
router.get('/history', authenticate, userController.getReadingHistory);
router.get('/cart', authenticate, userController.getCart);
router.post('/checkout', authenticate, userController.checkoutCart);
router.get('/notifications', authenticate, userController.getNotifications);
router.post('/notifications/:id/read', authenticate, userController.markNotificationRead);
router.get('/recommendations', authenticate, userController.getPersonalRecommendations);
router.get('/analytics', authenticate, userController.getAnalytics);

module.exports = router;
