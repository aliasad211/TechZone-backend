const express = require('express');
const router = express.Router();
const { getDashboardStats, getUsers, toggleBlockUser, getLowStockProducts } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.use(protect, admin); // All admin routes are protected

router.get('/stats', getDashboardStats);
router.get('/users', getUsers);
router.put('/users/:id/block', toggleBlockUser);
router.get('/low-stock', getLowStockProducts);

module.exports = router;
