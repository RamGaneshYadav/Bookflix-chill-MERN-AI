const express = require('express');
const router = express.Router();
const recommendationController = require('../controllers/recommendation.controller');
const { authenticate } = require('../middleware/auth.middleware');

router.get('/similar/:bookId', authenticate, recommendationController.getSimilarBooks);
router.get('/feed', authenticate, recommendationController.getHybridRecommendations);
module.exports = router;
