const express = require('express');
const {
  createOrder,
  getRestaurantOrders,
  updateOrderStatus,
  trackOrderById
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

// Public routes
router.post('/', createOrder);
router.get('/track/:id', trackOrderById);

// Protected Owner routes
router.get('/', protect, authorize('restaurant_owner', 'admin'), getRestaurantOrders);
router.put('/:id/status', protect, authorize('restaurant_owner', 'admin'), updateOrderStatus);

module.exports = router;
