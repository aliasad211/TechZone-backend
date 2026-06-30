const express = require('express');
const router = express.Router();
const { getDashboardStats, getUsers, toggleBlockUser, getLowStockProducts } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.use(protect, admin); // All admin routes are protected

router.get('/stats', getDashboardStats);
router.get('/users', getUsers);
router.put('/users/:id/block', toggleBlockUser);
router.get('/low-stock', getLowStockProducts);

// Upload product image to Cloudinary
router.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'Please upload an image file' });
  }
  res.json({
    url: req.file.path,
    public_id: req.file.filename || ''
  });
});

module.exports = router;
