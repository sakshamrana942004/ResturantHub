const bcrypt = require('bcryptjs');

// In-Memory Database Fallback Store (INR ₹ Currency & Indian Cuisine Menu)
const memoryStore = {
  users: [
    {
      _id: 'owner_demo_123',
      name: 'Restaurant Owner',
      email: 'owner@demo.com',
      passwordHash: bcrypt.hashSync('password123', 10),
      role: 'restaurant_owner',
      phone: '+91 98765 43210'
    }
  ],
  restaurants: [
    {
      _id: 'rest_demo_123',
      owner: 'owner_demo_123',
      name: 'Royal Spice Restaurant & Lounge',
      slug: 'demo',
      description: 'Authentic Indian delicacies, tandoori grills, rich curries, and handcrafted desserts.',
      phone: '+91 98765 43210',
      whatsappNumber: '919876543210',
      address: 'MG Road, Cyber City, Sector 29, Gurgaon, Haryana',
      googleMapsUrl: '',
      openingHours: '11:00 AM - 11:00 PM',
      deliveryCharges: 40,
      taxPercentage: 5,
      currency: '₹',
      logo: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=300&q=80',
      banner: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
      isActive: true
    }
  ],
  categories: [
    {
      _id: 'cat_1',
      restaurant: 'rest_demo_123',
      name: 'Starters & Appetizers',
      slug: 'starters-appetizers',
      description: 'Crispy, flavorful Indian starters grilled in authentic tandoor.',
      displayOrder: 1,
      isActive: true
    },
    {
      _id: 'cat_2',
      restaurant: 'rest_demo_123',
      name: 'Main Course Delights',
      slug: 'main-course-delights',
      description: 'Rich, aromatic curries cooked with fresh authentic spices.',
      displayOrder: 2,
      isActive: true
    },
    {
      _id: 'cat_3',
      restaurant: 'rest_demo_123',
      name: 'Biryani & Rice',
      slug: 'biryani-rice',
      description: 'Slow-cooked Dum Biryani infused with saffron & whole spices.',
      displayOrder: 3,
      isActive: true
    },
    {
      _id: 'cat_4',
      restaurant: 'rest_demo_123',
      name: 'Breads & Naan',
      slug: 'breads-naan',
      description: 'Freshly baked tandoori naans, rotis, and stuffed parathas.',
      displayOrder: 4,
      isActive: true
    },
    {
      _id: 'cat_5',
      restaurant: 'rest_demo_123',
      name: 'Beverages & Desserts',
      slug: 'beverages-desserts',
      description: 'Refreshing traditional drinks and sweet mouth-watering desserts.',
      displayOrder: 5,
      isActive: true
    }
  ],
  menuItems: [
    {
      _id: 'item_1',
      restaurant: 'rest_demo_123',
      category: 'cat_2',
      name: 'Paneer Butter Masala',
      slug: 'paneer-butter-masala',
      description: 'Cubes of fresh cottage cheese cooked in a rich, creamy tomato and cashew butter gravy.',
      price: 320,
      discountPrice: 290,
      images: ['https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=500&q=80'],
      isVeg: true,
      spicyLevel: 'Mild',
      isAvailable: true,
      isPopular: true,
      isRecommended: true,
      tags: ['Bestseller', 'Chef Special'],
      keywords: ['paneer', 'butter masala', 'curry']
    },
    {
      _id: 'item_2',
      restaurant: 'rest_demo_123',
      category: 'cat_2',
      name: 'Butter Chicken Special',
      slug: 'butter-chicken-special',
      description: 'Tender tandoori chicken simmered in a velvety smooth butter tomato sauce.',
      price: 380,
      discountPrice: 350,
      images: ['https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=500&q=80'],
      isVeg: false,
      spicyLevel: 'Medium',
      isAvailable: true,
      isPopular: true,
      isRecommended: true,
      tags: ['Non-Veg', 'Bestseller'],
      keywords: ['chicken', 'butter chicken']
    },
    {
      _id: 'item_3',
      restaurant: 'rest_demo_123',
      category: 'cat_3',
      name: 'Hyderabadi Chicken Biryani',
      slug: 'hyderabadi-chicken-biryani',
      description: 'Fragrant basmati rice slow-cooked with marinated chicken, saffron, and aromatic herbs.',
      price: 340,
      discountPrice: 0,
      images: ['https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80'],
      isVeg: false,
      spicyLevel: 'Spicy',
      isAvailable: true,
      isPopular: true,
      isRecommended: true,
      tags: ['Hyderabadi', 'Non-Veg'],
      keywords: ['biryani', 'chicken']
    },
    {
      _id: 'item_4',
      restaurant: 'rest_demo_123',
      category: 'cat_2',
      name: 'Dal Makhani Royal',
      slug: 'dal-makhani-royal',
      description: 'Black lentils slow-cooked overnight with cream, butter, and mild aromatic spices.',
      price: 280,
      discountPrice: 250,
      images: ['https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=500&q=80'],
      isVeg: true,
      spicyLevel: 'Mild',
      isAvailable: true,
      isPopular: true,
      isRecommended: false,
      tags: ['Vegetarian', 'Classic'],
      keywords: ['dal', 'makhani']
    },
    {
      _id: 'item_5',
      restaurant: 'rest_demo_123',
      category: 'cat_4',
      name: 'Garlic Butter Naan',
      slug: 'garlic-butter-naan',
      description: 'Leavened flatbread brushed with garlic butter and freshly chopped coriander.',
      price: 60,
      discountPrice: 0,
      images: ['https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=500&q=80'],
      isVeg: true,
      spicyLevel: 'Mild',
      isAvailable: true,
      isPopular: true,
      isRecommended: false,
      tags: ['Tandoori Bread'],
      keywords: ['naan', 'garlic']
    },
    {
      _id: 'item_6',
      restaurant: 'rest_demo_123',
      category: 'cat_1',
      name: 'Paneer Tikka Tandoori',
      slug: 'paneer-tikka-tandoori',
      description: 'Juicy cottage cheese cubes marinated in spiced yogurt and grilled in a clay tandoor.',
      price: 290,
      discountPrice: 0,
      images: ['https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=500&q=80'],
      isVeg: true,
      spicyLevel: 'Medium',
      isAvailable: true,
      isPopular: true,
      isRecommended: true,
      tags: ['Starter', 'Grill'],
      keywords: ['paneer', 'tikka']
    },
    {
      _id: 'item_7',
      restaurant: 'rest_demo_123',
      category: 'cat_5',
      name: 'Creamy Mango Lassi',
      slug: 'creamy-mango-lassi',
      description: 'Traditional chilled yogurt drink blended with Alphonso mango pulp and cardamom.',
      price: 120,
      discountPrice: 0,
      images: ['https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=500&q=80'],
      isVeg: true,
      spicyLevel: 'Mild',
      isAvailable: true,
      isPopular: true,
      isRecommended: false,
      tags: ['Beverage'],
      keywords: ['lassi', 'mango']
    },
    {
      _id: 'item_8',
      restaurant: 'rest_demo_123',
      category: 'cat_5',
      name: 'Hot Gulab Jamun (2 Pcs)',
      slug: 'hot-gulab-jamun',
      description: 'Soft milk solids dumplings fried golden and soaked in warm cardamom sugar syrup.',
      price: 140,
      discountPrice: 120,
      images: ['https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=500&q=80'],
      isVeg: true,
      spicyLevel: 'Mild',
      isAvailable: true,
      isPopular: true,
      isRecommended: true,
      tags: ['Dessert'],
      keywords: ['gulab jamun', 'sweet']
    }
  ],
  orders: [
    {
      _id: 'order_1',
      orderNumber: 'ORD-9821',
      restaurant: 'rest_demo_123',
      customerName: 'Rahul Sharma',
      customerPhone: '+91 98112 34567',
      orderType: 'dine_in',
      tableNumber: '4',
      items: [
        { name: 'Paneer Butter Masala', price: 290, quantity: 1, specialInstructions: 'Medium spicy' },
        { name: 'Garlic Butter Naan', price: 60, quantity: 2 }
      ],
      subtotal: 410,
      taxAmount: 20.50,
      deliveryFee: 0,
      grandTotal: 430.50,
      status: 'pending',
      paymentStatus: 'unpaid',
      createdAt: new Date().toISOString()
    }
  ]
};

module.exports = memoryStore;
