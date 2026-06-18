const User = require('../models/User');
const Book = require('../models/Book');
const Review = require('../models/Review');
const Payment = require('../models/Payment');
const Order = require('../models/Order');

exports.getDashboard = async (req, res) => {
  try {
    const users = await User.countDocuments();
    const books = await Book.countDocuments();
    const reviews = await Review.countDocuments();
    const topBooks = await Book.find().sort({ likes: -1 }).limit(6).lean();
    
    // Get order count
    const orders = await Order.countDocuments();
    
    // Compute revenue and pending payments
    const revenueAgg = await Payment.aggregate([
      { $match: { status: 'success' } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);
    const totalRevenue = (revenueAgg[0] && revenueAgg[0].total) || 0;
    const pendingPayments = await Payment.countDocuments({ status: 'pending' });

    res.json({ users, books, reviews, topBooks, totalRevenue, pendingPayments, orders });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch dashboard data', error: error.message });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').lean();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch users', error: error.message });
  }
};

exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find().lean();
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch books', error: error.message });
  }
};

exports.getReviews = async (req, res) => {
  try {
    const reviews = await Review.find().populate('user', 'name email').populate('book', 'title').lean();
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch reviews', error: error.message });
  }
};

exports.getAnalytics = async (req, res) => {
  try {
    const popularAuthors = await Book.aggregate([
      { $group: { _id: '$author', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]);
    res.json({ popularAuthors });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch analytics', error: error.message });
  }
};

exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('user', 'name email').populate('items.book', 'title price').sort({ createdAt: -1 }).lean();
    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch orders', error: error.message });
  }
};

exports.getPayments = async (req, res) => {
  try {
    const payments = await Payment.find().populate('user', 'name email').sort({ createdAt: -1 }).lean();
    res.json({ payments });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch payments', error: error.message });
  }
};

exports.approvePayment = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);
    if (!payment) return res.status(404).json({ message: 'Payment not found' });
    payment.status = 'success';
    await payment.save();
    res.json({ message: 'Payment approved', payment });
  } catch (error) {
    res.status(500).json({ message: 'Failed to approve payment', error: error.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete user', error: error.message });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete book', error: error.message });
  }
};

// Update user profile
exports.updateUser = async (req, res) => {
  try {
    const { name, email, bio, avatar, preferences, verified } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Update basic profile info
    if (name) user.name = name;
    if (email) {
      const existingEmail = await User.findOne({ email, _id: { $ne: req.params.id } });
      if (existingEmail) return res.status(409).json({ message: 'Email already in use' });
      user.email = email;
    }
    if (bio !== undefined) user.bio = bio;
    if (avatar !== undefined) user.avatar = avatar;
    if (verified !== undefined) user.verified = verified;

    // Update preferences
    if (preferences) {
      if (preferences.genres !== undefined) user.preferences.genres = preferences.genres;
      if (preferences.authors !== undefined) user.preferences.authors = preferences.authors;
      if (preferences.languages !== undefined) user.preferences.languages = preferences.languages;
    }

    await user.save();
    res.json({ message: 'User profile updated successfully', user });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update user profile', error: error.message });
  }
};

// Change user role
exports.changeUserRole = async (req, res) => {
  try {
    const { role } = req.body;
    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role. Must be user or admin' });
    }

    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot change your own role' });
    }

    user.role = role;
    await user.save();
    res.json({ message: `User role changed to ${role}`, user });
  } catch (error) {
    res.status(500).json({ message: 'Failed to change user role', error: error.message });
  }
};

// Ban/Suspend user
exports.banUser = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['active', 'suspended', 'banned'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status. Must be active, suspended, or banned' });
    }

    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot ban yourself' });
    }

    const oldStatus = user.status;
    user.status = status;
    await user.save();
    res.json({ message: `User status changed from ${oldStatus} to ${status}`, user });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update user status', error: error.message });
  }
};

// Reset user password
exports.resetUserPassword = async (req, res) => {
  try {
    const { newPassword } = req.body;
    if (!newPassword || newPassword.length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters' });
    }

    const user = await User.findById(req.params.id).select('+password');
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.password = newPassword;
    await user.save();
    res.json({ message: 'User password reset successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to reset user password', error: error.message });
  }
};

// Verify admin access
exports.verifyAdmin = async (req, res) => {
  try {
    res.json({ message: 'Admin verified', admin: req.user });
  } catch (error) {
    res.status(500).json({ message: 'Failed to verify admin', error: error.message });
  }
};
