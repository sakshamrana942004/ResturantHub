const mongoose = require('mongoose');
const Restaurant = require('../models/Restaurant');
const memoryStore = require('../utils/memoryStore');
const { asyncHandler } = require('../middleware/errorMiddleware');
const { uploadToCloudinary } = require('../utils/cloudinaryUpload');

const isDbConnected = (id) => mongoose.connection.readyState === 1 && (!id || mongoose.Types.ObjectId.isValid(id));

// @desc    Get current owner's restaurant profile
// @route   GET /api/restaurant/my-restaurant
// @access  Private (Owner)
exports.getMyRestaurant = asyncHandler(async (req, res) => {
  const userId = req.user?.id || req.user?._id;

  if (isDbConnected(userId)) {
    let restaurant = await Restaurant.findOne({ owner: userId });
    if (!restaurant) {
      restaurant = await Restaurant.create({
        owner: userId,
        name: `${req.user?.name || 'My'}'s Restaurant`
      });
    }
    return res.status(200).json({ success: true, restaurant });
  }

  let memRest = memoryStore.restaurants.find((r) => r.owner === userId) || memoryStore.restaurants[0];
  return res.status(200).json({ success: true, restaurant: memRest });
});

// @desc    Update restaurant profile settings
// @route   PUT /api/restaurant/my-restaurant
// @access  Private (Owner)
exports.updateRestaurantSettings = asyncHandler(async (req, res) => {
  const userId = req.user?.id || req.user?._id;
  const fieldsToUpdate = { ...req.body };

  if (isDbConnected(userId)) {
    let restaurant = await Restaurant.findOne({ owner: userId });
    if (!restaurant) {
      return res.status(404).json({ success: false, message: 'Restaurant profile not found' });
    }
    restaurant = await Restaurant.findByIdAndUpdate(restaurant._id, fieldsToUpdate, {
      new: true,
      runValidators: true
    });
    return res.status(200).json({ success: true, restaurant, message: 'Settings updated' });
  }

  let memRest = memoryStore.restaurants.find((r) => r.owner === userId) || memoryStore.restaurants[0];
  if (memRest) {
    Object.assign(memRest, fieldsToUpdate);
  }

  return res.status(200).json({ success: true, restaurant: memRest, message: 'Settings updated' });
});

// @desc    Upload restaurant logo
// @route   POST /api/restaurant/upload-logo
// @access  Private (Owner)
exports.uploadLogo = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'Please upload an image file' });
  }

  const uploadResult = await uploadToCloudinary(req.file.path, 'logos');
  const imageUrl = uploadResult.secure_url;
  const userId = req.user?.id || req.user?._id;

  if (isDbConnected(userId)) {
    const restaurant = await Restaurant.findOneAndUpdate(
      { owner: userId },
      { logo: imageUrl },
      { new: true }
    );
    return res.status(200).json({ success: true, logo: imageUrl, restaurant });
  }

  const memRest = memoryStore.restaurants.find((r) => r.owner === userId) || memoryStore.restaurants[0];
  if (memRest) memRest.logo = imageUrl;

  return res.status(200).json({ success: true, logo: imageUrl });
});

// @desc    Upload restaurant banner
// @route   POST /api/restaurant/upload-banner
// @access  Private (Owner)
exports.uploadBanner = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'Please upload an image file' });
  }

  const uploadResult = await uploadToCloudinary(req.file.path, 'banners');
  const imageUrl = uploadResult.secure_url;
  const userId = req.user?.id || req.user?._id;

  if (isDbConnected(userId)) {
    const restaurant = await Restaurant.findOneAndUpdate(
      { owner: userId },
      { banner: imageUrl },
      { new: true }
    );
    return res.status(200).json({ success: true, banner: imageUrl, restaurant });
  }

  const memRest = memoryStore.restaurants.find((r) => r.owner === userId) || memoryStore.restaurants[0];
  if (memRest) memRest.banner = imageUrl;

  return res.status(200).json({ success: true, banner: imageUrl });
});
