const fs = require('fs');
const User = require('../models/User');
const Book = require('../models/Book');
const cloudinary = require('../config/cloudinary.config');

exports.getProfile = async (req, res) => {
  const user = await User.findById(req.user.id)
    .populate('subscription', 'planName price frequency')
    .populate('favorites', 'title author coverImage price currency')
    .populate('bookmarks', 'title author coverImage price currency')
    .populate('cart', 'title author coverImage price currency')
    .populate('readingHistory', 'title author coverImage price currency')
    .populate('purchases', 'title author coverImage price currency')
    .lean();
  res.json(user);
};

exports.updateProfile = async (req, res) => {
  const updates = ['name', 'bio', 'preferences', 'email'];
  const payload = {};
  updates.forEach((field) => {
    if (req.body[field] !== undefined) payload[field] = req.body[field];
  });

  if (payload.email) {
    const existing = await User.findOne({ email: payload.email.toLowerCase(), _id: { $ne: req.user.id } });
    if (existing) {
      return res.status(409).json({ message: 'Email is already in use' });
    }
  }

  const user = await User.findByIdAndUpdate(req.user.id, payload, { new: true, runValidators: true }).lean();
  res.json(user);
};

exports.uploadAvatar = async (req, res) => {
  const file = req.file;
  if (!file) return res.status(400).json({ message: 'Avatar file is required' });

  const result = await cloudinary.uploader.upload(file.path, { folder: 'bookflix/avatars' });
  await fs.promises.unlink(file.path).catch(() => {});

  const user = await User.findByIdAndUpdate(req.user.id, { avatar: result.secure_url }, { new: true }).lean();
  res.json(user);
};

exports.getReadingHistory = async (req, res) => {
  const user = await User.findById(req.user.id)
    .populate({ path: 'readingHistory', select: 'title author coverImage price currency' })
    .lean();
  res.json(user.readingHistory || []);
};

exports.getCart = async (req, res) => {
  const user = await User.findById(req.user.id)
    .populate({ path: 'cart', select: 'title author coverImage price currency ratingAverage ratingCount' })
    .lean();
  res.json({ cart: user.cart || [] });
};

exports.getNotifications = async (req, res) => {
  const user = await User.findById(req.user.id).lean();
  const notifications = user.notifications?.length
    ? user.notifications.slice(-12).reverse()
    : [
        { title: 'Welcome', message: 'Your AI feed is ready with fresh picks.', read: false, createdAt: new Date() },
        { title: 'Tip', message: 'Favorite more titles to personalize recommendations.', read: false, createdAt: new Date() },
      ];
  res.json({ notifications });
};

exports.markNotificationRead = async (req, res) => {
  const { id } = req.params;
  const user = await User.findById(req.user.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  user.notifications = (user.notifications || []).map((n) => (n._id && n._id.toString() === id.toString()) ? { ...n, read: true } : n);
  await user.save();
  res.json({ notifications: user.notifications });
};

exports.checkoutCart = async (req, res) => {
  const user = await User.findById(req.user.id).populate('cart').populate('readingHistory').lean();
  const cartBooks = user.cart || [];
  if (!cartBooks.length) {
    return res.status(400).json({ message: 'Your cart is empty.' });
  }

  const purchaseIds = cartBooks.map((book) => book._id);
  const existingPurchases = new Set((user.purchases || []).map((item) => (item?._id ? item._id.toString() : item.toString())));
  const existingHistory = new Set((user.readingHistory || []).map((book) => (book?._id ? book._id.toString() : book.toString())));
  const newPurchased = purchaseIds.filter((id) => !existingPurchases.has(id.toString()));
  const newHistory = purchaseIds.filter((id) => !existingHistory.has(id.toString()));

  await User.findByIdAndUpdate(req.user.id, {
    $addToSet: {
      purchases: { $each: newPurchased },
      readingHistory: { $each: newHistory },
    },
    $set: { cart: [] },
  });

  const totalAmount = cartBooks.reduce((sum, book) => sum + (book.price || 0), 0);
  res.json({ message: 'Checkout complete. Books have been added to your library.', summary: { items: cartBooks.length, total: totalAmount, books: cartBooks } });
};

exports.getPersonalRecommendations = async (req, res) => {
  const user = await User.findById(req.user.id)
    .populate({ path: 'favorites', select: 'tags categories author' })
    .populate({ path: 'readingHistory', select: 'tags categories author' })
    .populate({ path: 'purchases', select: 'tags categories author' })
    .lean();

  const interactionTags = new Set(user.preferences?.genres || []);
  const interactionAuthors = new Set(user.preferences?.authors || []);
  const categoryIds = new Set();
  const excludedIds = new Set([
    ...(user.favorites || []),
    ...(user.readingHistory || []),
    ...(user.purchases || []),
  ].map((item) => (item?._id ? item._id.toString() : item.toString())));

  const collectInteraction = (book) => {
    if (!book) return;
    if (book.tags) book.tags.forEach((tag) => interactionTags.add(tag));
    if (book.author) interactionAuthors.add(book.author);
    if (book.categories) book.categories.forEach((category) => categoryIds.add(category.toString()));
  };

  (user.favorites || []).forEach(collectInteraction);
  (user.readingHistory || []).forEach(collectInteraction);
  (user.purchases || []).forEach(collectInteraction);

  const query = {
    _id: { $nin: Array.from(excludedIds) },
    $or: [
      { tags: { $in: Array.from(interactionTags) } },
      { author: { $in: Array.from(interactionAuthors) } },
      { categories: { $in: Array.from(categoryIds) } },
      { featured: true },
    ],
  };

  let recommendations = await Book.find(query).sort({ likes: -1, featured: -1 }).limit(12).lean();
  if (recommendations.length < 12) {
    const fallback = await Book.find({ _id: { $nin: Array.from(excludedIds) } })
      .sort({ likes: -1, ratingAverage: -1 })
      .limit(12 - recommendations.length)
      .lean();
    recommendations = [...recommendations, ...fallback];
  }

  res.json({ recommendations: recommendations.slice(0, 12) });
};

exports.getAnalytics = async (req, res) => {
  const bookmarks = req.user.bookmarks?.length || 0;
  const favorites = req.user.favorites?.length || 0;
  const cart = req.user.cart?.length || 0;
  const booksRead = req.user.readingHistory?.length || 0;
  const history = req.user.readingHistory?.length || 0;
  const readingStreak = Math.min(30, Math.max(1, Math.floor(booksRead / 2) + 2));
  const goalCompletion = Math.min(100, Math.floor((booksRead / 20) * 100) || 35);
  const quotes = [
    'Every turned page is a step into a new world.',
    'AI helps your next chapter feel impossible to put down.',
    'The best stories are found when discovery meets habit.',
    'Read boldly, discover deeply, and keep the momentum going.',
  ];
  const quote = quotes[booksRead % quotes.length];
  res.json({ bookmarks, favorites, cart, history, booksRead, readingStreak, goalCompletion, quote, memberSince: req.user.createdAt });
};
