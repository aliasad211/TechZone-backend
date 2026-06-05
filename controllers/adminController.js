const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
const getDashboardStats = asyncHandler(async (req, res) => {
  const totalUsers = await User.countDocuments({ role: 'user' });
  const totalProducts = await Product.countDocuments({ isActive: true });
  const totalOrders = await Order.countDocuments();
  const pendingOrders = await Order.countDocuments({ orderStatus: 'Pending' });

  const revenueData = await Order.aggregate([
    { $match: { orderStatus: { $ne: 'Cancelled' } } },
    { $group: { _id: null, total: { $sum: '$totalPrice' } } }
  ]);
  const totalRevenue = revenueData[0]?.total || 0;

  // Monthly sales (last 6 months)
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
  const monthlySales = await Order.aggregate([
    { $match: { createdAt: { $gte: sixMonthsAgo }, orderStatus: { $ne: 'Cancelled' } } },
    { $group: {
      _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
      revenue: { $sum: '$totalPrice' }, orders: { $sum: 1 }
    }},
    { $sort: { '_id.year': 1, '_id.month': 1 } }
  ]);

  // Top products
  const topProducts = await Order.aggregate([
    { $unwind: '$orderItems' },
    { $group: { _id: '$orderItems.product', totalSold: { $sum: '$orderItems.quantity' }, name: { $first: '$orderItems.name' } } },
    { $sort: { totalSold: -1 } },
    { $limit: 5 }
  ]);

  res.json({ totalUsers, totalProducts, totalOrders, pendingOrders, totalRevenue, monthlySales, topProducts });
});

// @desc    Get all users (admin)
// @route   GET /api/admin/users
const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find({ role: 'user' }).select('-password').sort({ createdAt: -1 });
  res.json(users);
});

// @desc    Block/Unblock user (admin)
// @route   PUT /api/admin/users/:id/block
const toggleBlockUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  user.isBlocked = !user.isBlocked;
  await user.save();
  res.json({ message: `User ${user.isBlocked ? 'blocked' : 'unblocked'}`, isBlocked: user.isBlocked });
});

// @desc    Get low stock products
// @route   GET /api/admin/low-stock
const getLowStockProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ stock: { $lte: 10 }, isActive: true }).sort({ stock: 1 });
  res.json(products);
});

module.exports = { getDashboardStats, getUsers, toggleBlockUser, getLowStockProducts };
