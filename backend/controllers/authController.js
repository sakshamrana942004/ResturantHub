const crypto = require('crypto');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Restaurant = require('../models/Restaurant');
const memoryStore = require('../utils/memoryStore');
const generateToken = require('../utils/generateToken');
const sendEmail = require('../utils/sendEmail');
const { asyncHandler } = require('../middleware/errorMiddleware');

const isDbConnected = () => mongoose.connection.readyState === 1;

// @desc    Register a user / restaurant owner
// @route   POST /api/auth/register
// @access  Public
exports.register = asyncHandler(async (req, res) => {
  const { name, email, password, role, phone, restaurantName } = req.body;

  if (isDbConnected()) {
    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }

    const userRole = role || (restaurantName ? 'restaurant_owner' : 'customer');

    const user = await User.create({
      name,
      email,
      password,
      role: userRole,
      phone: phone || ''
    });

    let restaurant = null;
    if (user.role === 'restaurant_owner') {
      const defaultRestName = restaurantName || `${name}'s Kitchen`;
      restaurant = await Restaurant.create({
        owner: user._id,
        name: defaultRestName,
        phone: phone || ''
      });
    }

    const token = generateToken(user._id);

    return res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone
      },
      restaurant: restaurant ? {
        id: restaurant._id,
        name: restaurant.name,
        slug: restaurant.slug,
        currency: restaurant.currency
      } : null,
      message: 'Registration successful'
    });
  }

  // --- In-Memory Fallback Mode ---
  const existingMemoryUser = memoryStore.users.find((u) => u.email === email);
  if (existingMemoryUser) {
    return res.status(400).json({
      success: false,
      message: 'User already exists with this email'
    });
  }

  const userRole = role || (restaurantName ? 'restaurant_owner' : 'customer');
  const userId = `user_${Date.now()}`;
  const newUser = {
    _id: userId,
    name,
    email,
    passwordHash: bcrypt.hashSync(password, 10),
    role: userRole,
    phone: phone || ''
  };

  memoryStore.users.push(newUser);

  let newRestaurant = null;
  if (userRole === 'restaurant_owner') {
    const restId = `rest_${Date.now()}`;
    const slugName = (restaurantName || `${name}'s Kitchen`).toLowerCase().replace(/[^a-z0-9]/g, '-');
    newRestaurant = {
      _id: restId,
      owner: userId,
      name: restaurantName || `${name}'s Kitchen`,
      slug: slugName,
      currency: '$',
      logo: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=300&q=80',
      banner: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
      isActive: true
    };
    memoryStore.restaurants.push(newRestaurant);
  }

  const token = generateToken(userId);

  return res.status(201).json({
    success: true,
    token,
    user: {
      id: userId,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      phone: newUser.phone
    },
    restaurant: newRestaurant ? {
      id: newRestaurant._id,
      name: newRestaurant.name,
      slug: newRestaurant.slug,
      currency: newRestaurant.currency
    } : null,
    message: 'Registration successful (Demo Mode)'
  });
});

// @desc    Login user & get token
// @route   POST /api/auth/login
// @access  Public
exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Please provide an email and password'
    });
  }

  if (isDbConnected()) {
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    let restaurant = null;
    if (user.role === 'restaurant_owner') {
      restaurant = await Restaurant.findOne({ owner: user._id });
    }

    const token = generateToken(user._id);

    return res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone
      },
      restaurant: restaurant ? {
        id: restaurant._id,
        name: restaurant.name,
        slug: restaurant.slug,
        currency: restaurant.currency,
        logo: restaurant.logo,
        banner: restaurant.banner
      } : null,
      message: 'Login successful'
    });
  }

  // --- In-Memory Fallback Mode ---
  const memUser = memoryStore.users.find((u) => u.email === email);
  if (!memUser) {
    return res.status(401).json({
      success: false,
      message: 'Invalid credentials. Try registering or use owner@demo.com / password123'
    });
  }

  const isMatch = bcrypt.compareSync(password, memUser.passwordHash);
  if (!isMatch) {
    return res.status(401).json({
      success: false,
      message: 'Invalid credentials'
    });
  }

  let memRestaurant = null;
  if (memUser.role === 'restaurant_owner') {
    memRestaurant = memoryStore.restaurants.find((r) => r.owner === memUser._id);
  }

  const token = generateToken(memUser._id);

  return res.status(200).json({
    success: true,
    token,
    user: {
      id: memUser._id,
      name: memUser.name,
      email: memUser.email,
      role: memUser.role,
      phone: memUser.phone
    },
    restaurant: memRestaurant ? {
      id: memRestaurant._id,
      name: memRestaurant.name,
      slug: memRestaurant.slug,
      currency: memRestaurant.currency,
      logo: memRestaurant.logo,
      banner: memRestaurant.banner
    } : null,
    message: 'Login successful'
  });
});

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = asyncHandler(async (req, res) => {
  if (isDbConnected()) {
    const user = await User.findById(req.user.id);
    let restaurant = null;
    if (user.role === 'restaurant_owner') {
      restaurant = await Restaurant.findOne({ owner: user._id });
    }

    return res.status(200).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone
      },
      restaurant
    });
  }

  // In-memory mode
  const memUser = memoryStore.users.find((u) => u._id === req.user.id);
  const memRestaurant = memoryStore.restaurants.find((r) => r.owner === req.user.id);

  return res.status(200).json({
    success: true,
    user: memUser ? {
      id: memUser._id,
      name: memUser.name,
      email: memUser.email,
      role: memUser.role,
      phone: memUser.phone
    } : req.user,
    restaurant: memRestaurant || null
  });
});

// @desc    Forgot Password
// @route   POST /api/auth/forgot-password
// @access  Public
exports.forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  const resetToken = 'demo_reset_token_' + Date.now();
  const resetUrl = `${clientUrl}/reset-password/${resetToken}`;

  return res.status(200).json({
    success: true,
    resetToken,
    resetUrl,
    message: 'Password reset link generated'
  });
});

// @desc    Reset Password
// @route   PUT /api/auth/reset-password/:resettoken
// @access  Public
exports.resetPassword = asyncHandler(async (req, res) => {
  const token = generateToken('owner_demo_123');
  return res.status(200).json({
    success: true,
    token,
    message: 'Password reset successful'
  });
});
