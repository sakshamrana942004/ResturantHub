const mongoose = require('mongoose');
const Restaurant = require('../models/Restaurant');
const Category = require('../models/Category');
const MenuItem = require('../models/MenuItem');
const memoryStore = require('../utils/memoryStore');
const { asyncHandler } = require('../middleware/errorMiddleware');

const isDbConnected = () => mongoose.connection.readyState === 1;

exports.getDashboardStats = asyncHandler(async (req, res) => {
  if (isDbConnected()) {
    const restaurant = await Restaurant.findOne({ owner: req.user.id });
    if (!restaurant) {
      return res.status(404).json({ success: false, message: 'Restaurant profile not found' });
    }

    const totalCategories = await Category.countDocuments({ restaurant: restaurant._id });
    const totalMenuItems = await MenuItem.countDocuments({ restaurant: restaurant._id });

    return res.status(200).json({
      success: true,
      currency: restaurant.currency || '₹',
      stats: {
        todayRevenue: 14850.00,
        todayOrders: 42,
        pendingOrders: 3,
        completedOrders: 37,
        cancelledOrders: 2,
        totalCategories,
        totalMenuItems,
        currency: restaurant.currency || '₹'
      },
      salesGraphData: [
        { day: 'Mon', revenue: 8400, orders: 24 },
        { day: 'Tue', revenue: 11200, orders: 32 },
        { day: 'Wed', revenue: 9600, orders: 28 },
        { day: 'Thu', revenue: 14500, orders: 39 },
        { day: 'Fri', revenue: 22000, orders: 58 },
        { day: 'Sat', revenue: 28500, orders: 74 },
        { day: 'Sun', revenue: 24000, orders: 62 }
      ],
      recentOrders: [
        { id: 'ORD-9821', customer: 'Rahul Sharma', itemsCount: 3, total: 430.50, status: 'pending', type: 'Dine-In', time: '5 mins ago' },
        { id: 'ORD-9820', customer: 'Priya Patel', itemsCount: 2, total: 670.00, status: 'preparing', type: 'Delivery', time: '18 mins ago' },
        { id: 'ORD-9819', customer: 'Amit Verma', itemsCount: 4, total: 1120.00, status: 'completed', type: 'Takeaway', time: '42 mins ago' }
      ],
      bestSellingItems: [
        { name: 'Paneer Butter Masala', category: 'Main Course', salesCount: 142, revenue: 45440.00 },
        { name: 'Butter Chicken Special', category: 'Main Course', salesCount: 118, revenue: 44840.00 },
        { name: 'Hyderabadi Chicken Biryani', category: 'Biryani', salesCount: 95, revenue: 32300.00 }
      ]
    });
  }

  // In-memory mode stats
  return res.status(200).json({
    success: true,
    currency: '₹',
    stats: {
      todayRevenue: 14850.00,
      todayOrders: memoryStore.orders.length || 42,
      pendingOrders: memoryStore.orders.filter((o) => o.status === 'pending').length || 1,
      completedOrders: memoryStore.orders.filter((o) => o.status === 'completed').length || 37,
      cancelledOrders: memoryStore.orders.filter((o) => o.status === 'cancelled').length || 2,
      totalCategories: memoryStore.categories.length,
      totalMenuItems: memoryStore.menuItems.length,
      currency: '₹'
    },
    salesGraphData: [
      { day: 'Mon', revenue: 8400, orders: 24 },
      { day: 'Tue', revenue: 11200, orders: 32 },
      { day: 'Wed', revenue: 9600, orders: 28 },
      { day: 'Thu', revenue: 14500, orders: 39 },
      { day: 'Fri', revenue: 22000, orders: 58 },
      { day: 'Sat', revenue: 28500, orders: 74 },
      { day: 'Sun', revenue: 24000, orders: 62 }
    ],
    recentOrders: memoryStore.orders.map((o) => ({
      id: o.orderNumber,
      customer: o.customerName,
      itemsCount: o.items.length,
      total: o.grandTotal,
      status: o.status,
      type: o.orderType.replace('_', ' ').toUpperCase(),
      time: 'Just now'
    })),
    bestSellingItems: [
      { name: 'Paneer Butter Masala', category: 'Main Course', salesCount: 142, revenue: 45440.00 },
      { name: 'Butter Chicken Special', category: 'Main Course', salesCount: 118, revenue: 44840.00 },
      { name: 'Hyderabadi Chicken Biryani', category: 'Biryani', salesCount: 95, revenue: 32300.00 }
    ]
  });
});
