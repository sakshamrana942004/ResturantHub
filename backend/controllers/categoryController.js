const mongoose = require('mongoose');
const Category = require('../models/Category');
const Restaurant = require('../models/Restaurant');
const memoryStore = require('../utils/memoryStore');
const { asyncHandler } = require('../middleware/errorMiddleware');
const { uploadToCloudinary } = require('../utils/cloudinaryUpload');

const isDbConnected = (id) => mongoose.connection.readyState === 1 && (!id || mongoose.Types.ObjectId.isValid(id));

exports.getCategories = asyncHandler(async (req, res) => {
  const userId = req.user?.id || req.user?._id;

  if (isDbConnected(userId)) {
    const restaurant = await Restaurant.findOne({ owner: userId });
    if (!restaurant) return res.status(200).json({ success: true, count: 0, categories: [] });
    const categories = await Category.find({ restaurant: restaurant._id }).sort({ displayOrder: 1 });
    return res.status(200).json({ success: true, count: categories.length, categories });
  }

  return res.status(200).json({ success: true, count: memoryStore.categories.length, categories: memoryStore.categories });
});

exports.createCategory = asyncHandler(async (req, res) => {
  const { name, description, displayOrder } = req.body;
  let imageUrl = '';
  if (req.file) {
    const result = await uploadToCloudinary(req.file.path, 'categories');
    imageUrl = result.secure_url;
  }

  const userId = req.user?.id || req.user?._id;

  if (isDbConnected(userId)) {
    const restaurant = await Restaurant.findOne({ owner: userId });
    if (restaurant) {
      const category = await Category.create({
        restaurant: restaurant._id,
        name,
        description,
        displayOrder: displayOrder || 0,
        image: imageUrl
      });
      return res.status(201).json({ success: true, category });
    }
  }

  const newCat = {
    _id: `cat_${Date.now()}`,
    name,
    description: description || '',
    displayOrder: Number(displayOrder || 0),
    image: imageUrl,
    isActive: true
  };
  memoryStore.categories.push(newCat);
  return res.status(201).json({ success: true, category: newCat });
});

exports.updateCategory = asyncHandler(async (req, res) => {
  const { name, description, displayOrder, isActive } = req.body;
  let imageUrl;
  if (req.file) {
    const result = await uploadToCloudinary(req.file.path, 'categories');
    imageUrl = result.secure_url;
  }

  const catId = req.params.id;

  if (isDbConnected(catId)) {
    let category = await Category.findById(catId);
    if (category) {
      const updateData = { name, description, displayOrder, isActive };
      if (imageUrl) updateData.image = imageUrl;
      category = await Category.findByIdAndUpdate(catId, updateData, { new: true });
      return res.status(200).json({ success: true, category });
    }
  }

  const cat = memoryStore.categories.find((c) => c._id === catId);
  if (cat) {
    if (name) cat.name = name;
    if (description !== undefined) cat.description = description;
    if (displayOrder !== undefined) cat.displayOrder = Number(displayOrder);
    if (imageUrl) cat.image = imageUrl;
  }
  return res.status(200).json({ success: true, category: cat });
});

exports.deleteCategory = asyncHandler(async (req, res) => {
  const catId = req.params.id;

  if (isDbConnected(catId)) {
    await Category.findByIdAndDelete(catId);
    return res.status(200).json({ success: true, message: 'Category deleted' });
  }

  memoryStore.categories = memoryStore.categories.filter((c) => c._id !== catId);
  return res.status(200).json({ success: true, message: 'Category deleted' });
});
