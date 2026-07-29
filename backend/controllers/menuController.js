const mongoose = require('mongoose');
const MenuItem = require('../models/MenuItem');
const Restaurant = require('../models/Restaurant');
const memoryStore = require('../utils/memoryStore');
const { asyncHandler } = require('../middleware/errorMiddleware');
const { uploadToCloudinary } = require('../utils/cloudinaryUpload');

const isDbConnected = (id) => mongoose.connection.readyState === 1 && (!id || mongoose.Types.ObjectId.isValid(id));

exports.getMenuItems = asyncHandler(async (req, res) => {
  const userId = req.user?.id || req.user?._id;

  if (isDbConnected(userId)) {
    const restaurant = await Restaurant.findOne({ owner: userId });
    if (!restaurant) return res.status(200).json({ success: true, count: 0, menuItems: [] });
    const menuItems = await MenuItem.find({ restaurant: restaurant._id }).populate('category', 'name slug');
    return res.status(200).json({ success: true, count: menuItems.length, menuItems });
  }

  return res.status(200).json({ success: true, count: memoryStore.menuItems.length, menuItems: memoryStore.menuItems });
});

exports.createMenuItem = asyncHandler(async (req, res) => {
  const { category, name, description, price, discountPrice, isVeg, spicyLevel, isAvailable, isPopular, isRecommended, tags, keywords } = req.body;
  let imageUrls = [];

  if (req.files && req.files.length > 0) {
    for (const file of req.files) {
      const result = await uploadToCloudinary(file.path, 'menu-items');
      imageUrls.push(result.secure_url);
    }
  }

  const userId = req.user?.id || req.user?._id;

  if (isDbConnected(userId)) {
    const restaurant = await Restaurant.findOne({ owner: userId });
    if (restaurant) {
      const menuItem = await MenuItem.create({
        restaurant: restaurant._id,
        category,
        name,
        description,
        price: Number(price),
        discountPrice: Number(discountPrice || 0),
        images: imageUrls,
        isVeg: String(isVeg) === 'true',
        spicyLevel: spicyLevel || 'Mild',
        isAvailable: String(isAvailable) !== 'false',
        isPopular: String(isPopular) === 'true',
        isRecommended: String(isRecommended) === 'true',
        tags: typeof tags === 'string' ? tags.split(',').map((t) => t.trim()) : tags || [],
        keywords: typeof keywords === 'string' ? keywords.split(',').map((k) => k.trim()) : keywords || []
      });
      return res.status(201).json({ success: true, menuItem });
    }
  }

  const newItem = {
    _id: `item_${Date.now()}`,
    category,
    name,
    description: description || '',
    price: Number(price),
    discountPrice: Number(discountPrice || 0),
    images: imageUrls.length > 0 ? imageUrls : ['https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80'],
    isVeg: String(isVeg) === 'true',
    spicyLevel: spicyLevel || 'Mild',
    isAvailable: true,
    isPopular: String(isPopular) === 'true',
    isRecommended: String(isRecommended) === 'true',
    tags: typeof tags === 'string' ? tags.split(',').map((t) => t.trim()) : tags || [],
    keywords: typeof keywords === 'string' ? keywords.split(',').map((k) => k.trim()) : keywords || []
  };
  memoryStore.menuItems.push(newItem);
  return res.status(201).json({ success: true, menuItem: newItem });
});

exports.updateMenuItem = asyncHandler(async (req, res) => {
  const itemId = req.params.id;

  if (isDbConnected(itemId)) {
    const menuItem = await MenuItem.findByIdAndUpdate(itemId, req.body, { new: true });
    if (menuItem) return res.status(200).json({ success: true, menuItem });
  }

  const item = memoryStore.menuItems.find((i) => i._id === itemId);
  if (item) Object.assign(item, req.body);
  return res.status(200).json({ success: true, menuItem: item });
});

exports.deleteMenuItem = asyncHandler(async (req, res) => {
  const itemId = req.params.id;

  if (isDbConnected(itemId)) {
    await MenuItem.findByIdAndDelete(itemId);
    return res.status(200).json({ success: true, message: 'Item deleted' });
  }

  memoryStore.menuItems = memoryStore.menuItems.filter((i) => i._id !== itemId);
  return res.status(200).json({ success: true, message: 'Item deleted' });
});
