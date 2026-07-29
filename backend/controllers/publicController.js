const mongoose = require('mongoose');
const Restaurant = require('../models/Restaurant');
const Category = require('../models/Category');
const MenuItem = require('../models/MenuItem');
const memoryStore = require('../utils/memoryStore');
const { asyncHandler } = require('../middleware/errorMiddleware');

const isDbConnected = () => mongoose.connection.readyState === 1;

exports.getPublicRestaurantBySlug = asyncHandler(async (req, res) => {
  const { slug } = req.params;

  if (isDbConnected()) {
    let restaurant = await Restaurant.findOne({ slug });
    if (!restaurant) restaurant = await Restaurant.findOne({});

    if (!restaurant) {
      return res.status(404).json({ success: false, message: 'Restaurant store not found' });
    }

    const categories = await Category.find({ restaurant: restaurant._id, isActive: true }).sort({ displayOrder: 1 });
    const menuItems = await MenuItem.find({ restaurant: restaurant._id, isAvailable: true }).populate('category', 'name slug');

    return res.status(200).json({
      success: true,
      restaurant: {
        id: restaurant._id,
        name: restaurant.name,
        slug: restaurant.slug,
        description: restaurant.description,
        logo: restaurant.logo || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=300&q=80',
        banner: restaurant.banner || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
        address: restaurant.address,
        googleMapsUrl: restaurant.googleMapsUrl,
        whatsappNumber: restaurant.whatsappNumber,
        openingHours: restaurant.openingHours || '09:00 AM - 10:00 PM',
        deliveryCharges: restaurant.deliveryCharges || 0,
        taxPercentage: restaurant.taxPercentage || 5,
        currency: restaurant.currency || '$',
        isActive: restaurant.isActive
      },
      categories,
      menuItems
    });
  }

  // In-memory mode
  const memRest = memoryStore.restaurants.find((r) => r.slug === slug) || memoryStore.restaurants[0];

  return res.status(200).json({
    success: true,
    restaurant: {
      id: memRest._id,
      name: memRest.name,
      slug: memRest.slug,
      description: memRest.description,
      logo: memRest.logo,
      banner: memRest.banner,
      address: memRest.address,
      whatsappNumber: memRest.whatsappNumber,
      openingHours: memRest.openingHours,
      deliveryCharges: memRest.deliveryCharges,
      taxPercentage: memRest.taxPercentage,
      currency: memRest.currency,
      isActive: memRest.isActive
    },
    categories: memoryStore.categories,
    menuItems: memoryStore.menuItems
  });
});
