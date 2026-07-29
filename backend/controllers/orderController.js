const mongoose = require('mongoose');
const Order = require('../models/Order');
const Restaurant = require('../models/Restaurant');
const memoryStore = require('../utils/memoryStore');
const { asyncHandler } = require('../middleware/errorMiddleware');

const isDbConnected = () => mongoose.connection.readyState === 1;

exports.createOrder = asyncHandler(async (req, res) => {
  const {
    restaurantId,
    customerName,
    customerPhone,
    orderType,
    tableNumber,
    items,
    subtotal,
    taxAmount,
    deliveryFee,
    grandTotal,
    notes
  } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ success: false, message: 'Cart cannot be empty' });
  }

  if (isDbConnected()) {
    let targetRestaurantId = restaurantId;
    if (!targetRestaurantId) {
      const defaultRest = await Restaurant.findOne({});
      targetRestaurantId = defaultRest?._id;
    }

    const order = await Order.create({
      restaurant: targetRestaurantId,
      customerName,
      customerPhone,
      orderType: orderType || 'dine_in',
      tableNumber: tableNumber || '',
      items,
      subtotal: Number(subtotal),
      taxAmount: Number(taxAmount || 0),
      deliveryFee: Number(deliveryFee || 0),
      grandTotal: Number(grandTotal),
      notes: notes || ''
    });

    return res.status(201).json({ success: true, order, message: 'Order placed successfully' });
  }

  // Memory store mode
  const newOrder = {
    _id: `order_${Date.now()}`,
    orderNumber: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
    restaurant: 'rest_demo_123',
    customerName,
    customerPhone,
    orderType: orderType || 'dine_in',
    tableNumber: tableNumber || '',
    items,
    subtotal: Number(subtotal),
    taxAmount: Number(taxAmount || 0),
    deliveryFee: Number(deliveryFee || 0),
    grandTotal: Number(grandTotal),
    status: 'pending',
    paymentStatus: 'unpaid',
    createdAt: new Date().toISOString()
  };

  memoryStore.orders.unshift(newOrder);

  return res.status(201).json({ success: true, order: newOrder, message: 'Order placed successfully' });
});

exports.getRestaurantOrders = asyncHandler(async (req, res) => {
  if (isDbConnected()) {
    const restaurant = await Restaurant.findOne({ owner: req.user.id });
    if (!restaurant) return res.status(404).json({ success: false, message: 'Restaurant not found' });
    const orders = await Order.find({ restaurant: restaurant._id }).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: orders.length, orders });
  }

  return res.status(200).json({ success: true, count: memoryStore.orders.length, orders: memoryStore.orders });
});

exports.updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  if (isDbConnected()) {
    let order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    order.status = status;
    if (status === 'completed') order.paymentStatus = 'paid';
    await order.save();
    return res.status(200).json({ success: true, order, message: `Order status updated to ${status}` });
  }

  const order = memoryStore.orders.find((o) => o._id === req.params.id);
  if (order) {
    order.status = status;
    if (status === 'completed') order.paymentStatus = 'paid';
  }
  return res.status(200).json({ success: true, order, message: `Order status updated to ${status}` });
});

exports.trackOrderById = asyncHandler(async (req, res) => {
  if (isDbConnected()) {
    const order = await Order.findById(req.params.id).populate('restaurant', 'name phone logo currency whatsappNumber');
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    return res.status(200).json({ success: true, order });
  }

  const order = memoryStore.orders.find((o) => o._id === req.params.id) || memoryStore.orders[0];
  return res.status(200).json({
    success: true,
    order: {
      ...order,
      restaurant: memoryStore.restaurants[0]
    }
  });
});
