const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const { authenticate, authorize } = require('../middleware/auth.middleware');

router.use(authenticate, authorize('admin'));

// Verify admin access
router.get('/verify', adminController.verifyAdmin);

// Dashboard and Analytics
router.get('/dashboard', adminController.getDashboard);
router.get('/analytics', adminController.getAnalytics);

// User Management
router.get('/users', adminController.getUsers);
router.put('/users/:id', adminController.updateUser);
router.put('/users/:id/role', adminController.changeUserRole);
router.put('/users/:id/status', adminController.banUser);
router.put('/users/:id/reset-password', adminController.resetUserPassword);
router.delete('/users/:id', adminController.deleteUser);

// Book Management
router.get('/books', adminController.getBooks);
router.delete('/books/:id', adminController.deleteBook);

// Order Management
router.get('/orders', adminController.getOrders);

// Payment Management
router.get('/payments', adminController.getPayments);
router.post('/payments/:id/approve', adminController.approvePayment);

// Review Management
router.get('/reviews', adminController.getReviews);

module.exports = router;
