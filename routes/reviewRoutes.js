const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const Review = require('../models/Review');
const Product = require('../models/Product');
const { protect } = require('../middleware/authMiddleware');

// Create review
router.post('/:productId', protect, asyncHandler(async (req, res) => {
  const { rating, title, comment } = req.body;
  const review = await Review.create({
    user: req.user._id, product: req.params.productId, rating, title, comment
  });

  // Update product avg rating
  const reviews = await Review.find({ product: req.params.productId });
  const avgRating = reviews.reduce((a, r) => a + r.rating, 0) / reviews.length;
  await Product.findByIdAndUpdate(req.params.productId, {
    ratings: avgRating.toFixed(1), numReviews: reviews.length
  });

  res.status(201).json(review);
}));

// Get product reviews
router.get('/:productId', asyncHandler(async (req, res) => {
  const reviews = await Review.find({ product: req.params.productId })
    .populate('user', 'name avatar').sort({ createdAt: -1 });
  res.json(reviews);
}));

module.exports = router;
