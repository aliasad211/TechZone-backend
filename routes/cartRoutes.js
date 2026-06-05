const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');

// Cart is stored in frontend localStorage + synced to user profile optionally
// This route handles server-side cart operations if needed

// Get cart (from localStorage is preferred, this is fallback)
router.get('/', protect, asyncHandler(async (req, res) => {
  res.json({ message: 'Use localStorage cart on frontend' });
}));

// Add to wishlist
router.post('/wishlist/:productId', protect, asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const productId = req.params.productId;
  const idx = user.wishlist.indexOf(productId);
  if (idx === -1) user.wishlist.push(productId);
  else user.wishlist.splice(idx, 1);
  await user.save();
  res.json({ wishlist: user.wishlist, added: idx === -1 });
}));

// Get wishlist
router.get('/wishlist', protect, asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate('wishlist');
  res.json(user.wishlist);
}));

module.exports = router;
