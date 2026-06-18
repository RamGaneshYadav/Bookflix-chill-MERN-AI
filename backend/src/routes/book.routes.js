const express = require('express');
const router = express.Router();
const bookController = require('../controllers/book.controller');
const { authenticate, authorize } = require('../middleware/auth.middleware');
const validator = require('../middleware/validate.middleware');
const { createBookSchema, updateBookSchema } = require('../validators/book.validator');

router.get('/', bookController.getBooks);
router.get('/search', bookController.searchBooks);
router.get('/featured', bookController.getFeaturedBooks);
router.get('/sections', bookController.getBookSections);
router.get('/:id/download', authenticate, bookController.downloadBook);
router.get('/:id/stream', authenticate, bookController.streamBook);
router.post('/:id/purchase', authenticate, bookController.purchaseBook);
router.get('/:id/reviews', bookController.getBookReviews);
router.get('/:id', bookController.getBookById);
router.post('/', authenticate, authorize('admin'), validator(createBookSchema), bookController.createBook);
router.put('/:id', authenticate, authorize('admin'), validator(updateBookSchema), bookController.updateBook);
router.delete('/:id', authenticate, authorize('admin'), bookController.deleteBook);
router.post('/:id/like', authenticate, bookController.likeBook);
router.post('/:id/favorite', authenticate, bookController.favoriteBook);
router.post('/:id/bookmark', authenticate, bookController.bookmarkBook);
router.post('/:id/cart', authenticate, bookController.addToCart);
router.post('/:id/review', authenticate, bookController.addReview);

module.exports = router;
