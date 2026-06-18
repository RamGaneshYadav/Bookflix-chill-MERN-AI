const http = require('http');
const https = require('https');
const mongoose = require('mongoose');
const Book = require('../models/Book');
const Category = require('../models/Category');
const Review = require('../models/Review');
const User = require('../models/User');
const Payment = require('../models/Payment');
const Order = require('../models/Order');

const createSafeFilename = (title) => {
  return `${title || 'book'}`
    .replace(/[^a-z0-9]+/gi, '_')
    .replace(/^_+|_+$/g, '')
    .toLowerCase() + '.pdf';
};

const proxyPdfStream = (fileUrl, res, fileName, inline = false, maxRedirects = 5) => {
  const parsedUrl = new URL(fileUrl);
  const client = parsedUrl.protocol === 'https:' ? https : http;

  const logger = require('../utils/logger');

  client.get(fileUrl, { headers: { 'User-Agent': 'Bookflix/1.0' } }, (remoteRes) => {
    if ([301, 302, 303, 307, 308].includes(remoteRes.statusCode) && remoteRes.headers.location && maxRedirects > 0) {
      const nextUrl = new URL(remoteRes.headers.location, fileUrl).toString();
      return proxyPdfStream(nextUrl, res, fileName, inline, maxRedirects - 1);
    }

    if (remoteRes.statusCode >= 400) {
      logger.error(`proxyPdfStream: remote returned status ${remoteRes.statusCode} for ${fileUrl}`);
      // try to read remote error body if available (best effort)
      let body = '';
      remoteRes.setEncoding('utf8');
      remoteRes.on('data', (chunk) => { body += chunk; });
      remoteRes.on('end', () => {
        logger.error('proxyPdfStream remote body:', body.slice(0, 200));
        return res.status(remoteRes.statusCode).json({ message: 'Unable to fetch PDF file from source', remoteStatus: remoteRes.statusCode, remoteBody: body.slice(0, 1000) });
      });
    }

    res.setHeader('Content-Type', remoteRes.headers['content-type'] || 'application/pdf');
    res.setHeader('Content-Disposition', `${inline ? 'inline' : 'attachment'}; filename="${fileName}"`);
    if (remoteRes.headers['content-length']) {
      res.setHeader('Content-Length', remoteRes.headers['content-length']);
    }

    remoteRes.pipe(res);
  }).on('error', (error) => {
    logger.error(`proxyPdfStream network error for ${fileUrl}:`, error.message);
    res.status(502).json({ message: 'Failed to stream PDF file', error: error.message });
  });
};

exports.getBooks = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 16;
  const filters = {};

  if (req.query.category) {
    const categoryValue = req.query.category.toString().trim();
    if (mongoose.Types.ObjectId.isValid(categoryValue)) {
      filters.categories = categoryValue;
    } else {
      const escaped = categoryValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const categoryDoc = await Category.findOne({
        $or: [
          { slug: categoryValue.toLowerCase() },
          { name: new RegExp(`^${escaped}$`, 'i') },
        ],
      }).lean();
      if (categoryDoc) {
        filters.categories = categoryDoc._id;
      } else {
        filters.tags = categoryValue.toLowerCase();
      }
    }
  }
  if (req.query.author) filters.author = req.query.author;
  if (req.query.premium) filters.premium = req.query.premium === 'true';

  const books = await Book.find(filters)
    .sort({ featured: -1, createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit)
    .lean();

  const total = await Book.countDocuments(filters);
  res.json({ page, total, count: books.length, books });
};

exports.getFeaturedBooks = async (req, res) => {
  const featured = await Book.find({ featured: true }).limit(12).lean();
  res.json({ featured });
};

exports.getBookSections = async (req, res) => {
  const sections = [
    { title: 'New Arrivals', filters: {} },
    { title: 'Technical Books', filters: { tags: 'technical' } },
    { title: 'Magical Books', filters: { tags: 'magical' } },
    { title: 'Research Papers', filters: { tags: 'research' } },
    { title: 'Magazines', filters: { tags: 'magazine' } },
    { title: 'Nobel Books', filters: { tags: 'nobel' } },
    { title: 'Story Books', filters: { tags: 'story' } },
  ];

  const results = await Promise.all(
    sections.map(async (section) => {
      const query = { ...section.filters };
      if (query.tags) {
        query.tags = { $in: [query.tags] };
      }
      const books = await Book.find(query)
        .sort({ featured: -1, createdAt: -1 })
        .limit(6)
        .lean();
      return { title: section.title, books };
    })
  );

  res.json({ sections: results });
};

exports.getBookById = async (req, res) => {
  const book = await Book.findById(req.params.id)
    .populate({ path: 'categories', model: 'Category' })
    .lean();
  if (!book) return res.status(404).json({ message: 'Book not found' });

  const reviews = await Review.find({ book: book._id, published: true })
    .populate('user', 'name')
    .sort({ createdAt: -1 })
    .lean();

  res.json({ ...book, reviews });
};

exports.getBookReviews = async (req, res) => {
  const reviews = await Review.find({ book: req.params.id, published: true })
    .populate('user', 'name')
    .sort({ createdAt: -1 })
    .lean();
  res.json({ reviews });
};

const hasPurchasedBook = (user, bookId) => user.purchases.some((purchase) => purchase.toString() === bookId.toString());

exports.streamBook = async (req, res) => {
  const book = await Book.findById(req.params.id).lean();
  if (!book || !book.pdfUrl) return res.status(404).json({ message: 'Book PDF not found' });

  const user = await User.findById(req.user.id);
  if (!user) return res.status(401).json({ message: 'Authentication required' });

  if ((book.price > 0 || book.premium) && !hasPurchasedBook(user, book._id)) {
    return res.status(403).json({ message: 'Purchase required to access this book' });
  }

  const fileName = createSafeFilename(book.title);
  proxyPdfStream(book.pdfUrl, res, fileName, true);
};

exports.downloadBook = async (req, res) => {
  const book = await Book.findById(req.params.id).lean();
  if (!book || !book.pdfUrl) return res.status(404).json({ message: 'Book PDF not found' });

  const user = await User.findById(req.user.id);
  if (!user) return res.status(401).json({ message: 'Authentication required' });

  if ((book.price > 0 || book.premium) && !hasPurchasedBook(user, book._id)) {
    return res.status(403).json({ message: 'Purchase required to access this book' });
  }

  const fileName = createSafeFilename(book.title);
  proxyPdfStream(book.pdfUrl, res, fileName, false);
};

exports.purchaseBook = async (req, res) => {
  const book = await Book.findById(req.params.id).lean();
  if (!book) return res.status(404).json({ message: 'Book not found' });

  const user = await User.findById(req.user.id);
  if (!user) return res.status(401).json({ message: 'Authentication required' });

  if (!hasPurchasedBook(user, book._id)) {
    user.purchases.push(book._id);
    await user.save();

    // create order and payment record
    try {
      const order = await Order.create({
        user: user._id,
        items: [{ book: book._id, price: book.price || 0, quantity: 1 }],
        totalAmount: book.price || 0,
        currency: book.currency || 'INR',
        status: 'completed',
      });

      await Payment.create({
        user: user._id,
        amount: book.price || 0,
        currency: book.currency || 'INR',
        status: 'success',
        stripeSessionId: null,
      });
    } catch (err) {
      // don't block purchase if order creation fails
      const logger = require('../utils/logger');
      logger.error('Order/Payment creation failed', err.message);
    }
  }

  res.json({ message: 'Book purchased successfully', purchased: true, bookId: book._id });
};

exports.createBook = async (req, res) => {
  const book = await Book.create(req.body);
  res.status(201).json(book);
};

exports.updateBook = async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json(book);
};

exports.deleteBook = async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: 'Book deleted successfully' });
};

exports.searchBooks = async (req, res) => {
  const query = req.query.q || '';
  const books = await Book.find({ $text: { $search: query } })
    .sort({ score: { $meta: 'textScore' } })
    .limit(20)
    .lean();

  res.json({ query, books });
};

exports.likeBook = async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  book.likes += 1;
  await book.save();
  res.json({ likes: book.likes });
};

exports.bookmarkBook = async (req, res) => {
  const user = await User.findById(req.user.id);
  const bookId = req.params.id;
  const index = user.bookmarks.findIndex((id) => id.toString() === bookId.toString());
  if (index === -1) {
    user.bookmarks.push(bookId);
  } else {
    user.bookmarks.splice(index, 1);
  }
  await user.save();
  res.json({ bookmarks: user.bookmarks });
};

exports.favoriteBook = async (req, res) => {
  const user = await User.findById(req.user.id);
  const bookId = req.params.id;
  const index = user.favorites.findIndex((id) => id.toString() === bookId.toString());
  if (index === -1) {
    user.favorites.push(bookId);
    // add structured notification for user
    try {
      const book = await Book.findById(bookId).lean();
      const note = { title: 'Favorited', message: `You added "${book?.title || 'a book'}" to favorites.`, read: false, createdAt: new Date() };
      user.notifications = user.notifications || [];
      user.notifications.push(note);
    } catch (err) {
      // ignore notification errors
    }
  } else {
    user.favorites.splice(index, 1);
    try {
      const book = await Book.findById(bookId).lean();
      const note = { title: 'Unfavorited', message: `You removed "${book?.title || 'a book'}" from favorites.`, read: false, createdAt: new Date() };
      user.notifications = user.notifications || [];
      user.notifications.push(note);
    } catch (err) {}
  }
  await user.save();
  res.json({ favorites: user.favorites, notifications: user.notifications });
};

exports.addToCart = async (req, res) => {
  const user = await User.findById(req.user.id);
  const bookId = req.params.id;
  const index = user.cart.findIndex((id) => id.toString() === bookId.toString());
  if (index === -1) {
    user.cart.push(bookId);
  } else {
    user.cart.splice(index, 1);
  }
  await user.save();
  res.json({ cart: user.cart });
};

exports.addReview = async (req, res) => {
  const review = await Review.create({ user: req.user.id, book: req.params.id, ...req.body });
  const book = await Book.findById(req.params.id);
  const reviews = await Review.find({ book: book.id, published: true });
  const average = reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length;
  book.ratingAverage = average.toFixed(1);
  book.ratingCount = reviews.length;
  await book.save();
  res.status(201).json(review);
};
