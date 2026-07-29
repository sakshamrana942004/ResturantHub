const { asyncHandler } = require('../middleware/errorMiddleware');

/**
 * Intelligent AI Menu Generator engine mapping food profiles, dish characteristics, and copy writing templates.
 */
const foodKnowledgeBase = {
  butter: {
    description: "Tender boneless chicken pieces cooked in a velvety, rich tomato butter gravy infused with aromatic Garam Masala, heavy cream, and finished with fresh kasuri methi.",
    category: "Main Course",
    spicyLevel: "Mild",
    isVeg: false,
    tags: ["Chef Special", "Best Seller", "Rich & Creamy"],
    keywords: ["butter chicken", "indian curry", "creamy gravy", "naan pairing", "murgh makhani"]
  },
  pizza: {
    description: "Hand-stretched artisan sourdough pizza topped with San Marzano tomato sauce, fresh mozzarella fior di latte, extra virgin olive oil, and fresh basil leaves baked to charred perfection.",
    category: "Pizza",
    spicyLevel: "Mild",
    isVeg: true,
    tags: ["Wood Fired", "Artisan Sourdough", "Popular"],
    keywords: ["pizza", "neapolitan", "sourdough", "mozzarella", "italian classic"]
  },
  burger: {
    description: "Juicy smash patty layered with melted sharp cheddar cheese, caramelized onions, crisp iceberg lettuce, house special smoked aioli on a toasted brioche bun.",
    category: "Burgers",
    spicyLevel: "Medium",
    isVeg: false,
    tags: ["Smash Patty", "House Favorite", "Gourmet"],
    keywords: ["burger", "cheeseburger", "brioche", "smash burger", "gourmet patty"]
  },
  tacos: {
    description: "Slow-roasted marinated meat served on warm handmade corn tortillas topped with fresh cilantro, diced red onions, crumbled cotija cheese, and spicy salsa verde.",
    category: "Mexican & Tacos",
    spicyLevel: "Hot",
    isVeg: false,
    tags: ["Street Style", "Gluten Free Friendly", "Spicy Pick"],
    keywords: ["tacos", "mexican", "carnitas", "street food", "salsa verde"]
  },
  pasta: {
    description: "Al dente fettuccine tossed in a silky garlic parmesan cream sauce, finished with cracked black pepper and freshly shaved Parmigiano-Reggiano.",
    category: "Pasta",
    spicyLevel: "Mild",
    isVeg: true,
    tags: ["Italian Classic", "Creamy Pasta", "Comfort Food"],
    keywords: ["fettuccine", "alfredo", "pasta", "parmesan", "creamy pasta"]
  },
  coffee: {
    description: "Double shot of rich espresso layered with steamed whole milk, subtle Madagascar vanilla, and drizzled with warm salted caramel.",
    category: "Beverages",
    spicyLevel: "Mild",
    isVeg: true,
    tags: ["Signature Brew", "Artisan Coffee", "Cold / Hot"],
    keywords: ["latte", "espresso", "caramel macchiato", "specialty coffee"]
  }
};

// @desc    Generate AI Menu Description & Attributes
// @route   POST /api/ai/generate-menu-item
// @access  Private (Owner/Admin)
exports.generateMenuItemAI = asyncHandler(async (req, res) => {
  const { dishName } = req.body;

  if (!dishName) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a dish name for the AI generator'
    });
  }

  const queryLower = dishName.toLowerCase();
  let matchedProfile = null;

  for (const key of Object.keys(foodKnowledgeBase)) {
    if (queryLower.includes(key)) {
      matchedProfile = foodKnowledgeBase[key];
      break;
    }
  }

  // Generic AI fallback for any dish name
  if (!matchedProfile) {
    const isVegGuess = !(queryLower.includes('chicken') || queryLower.includes('beef') || queryLower.includes('pork') || queryLower.includes('fish') || queryLower.includes('shrimp') || queryLower.includes('mutton') || queryLower.includes('meat'));
    const isSpicyGuess = queryLower.includes('spicy') || queryLower.includes('chilli') || queryLower.includes('hot') || queryLower.includes('peri') || queryLower.includes('schezwan');

    matchedProfile = {
      description: `Delicious homemade ${dishName} prepared fresh with premium quality ingredients, balanced spices, and garnished for an exceptional culinary experience.`,
      category: queryLower.includes('drink') || queryLower.includes('juice') || queryLower.includes('tea') ? 'Beverages' : 'Specialties',
      spicyLevel: isSpicyGuess ? 'Hot' : 'Mild',
      isVeg: isVegGuess,
      tags: ['Freshly Prepared', 'Chef Signature', 'Customer Choice'],
      keywords: [queryLower, `${queryLower} dish`, 'specialty', 'restaurant menu']
    };
  }

  res.status(200).json({
    success: true,
    dishName,
    aiGenerated: {
      description: matchedProfile.description,
      suggestedCategory: matchedProfile.category,
      suggestedSpicyLevel: matchedProfile.spicyLevel,
      isVeg: matchedProfile.isVeg,
      suggestedTags: matchedProfile.tags,
      suggestedKeywords: matchedProfile.keywords
    }
  });
});
