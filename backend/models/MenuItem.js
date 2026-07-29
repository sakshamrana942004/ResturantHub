const mongoose = require('mongoose');
const slugify = require('slugify');

const MenuItemSchema = new mongoose.Schema(
  {
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: true
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true
    },
    name: {
      type: String,
      required: [true, 'Please add a food item name'],
      trim: true
    },
    slug: {
      type: String
    },
    description: {
      type: String,
      default: ''
    },
    price: {
      type: Number,
      required: [true, 'Please add a price']
    },
    discountPrice: {
      type: Number,
      default: 0
    },
    images: {
      type: [String],
      default: []
    },
    isVeg: {
      type: Boolean,
      default: true
    },
    spicyLevel: {
      type: String,
      enum: ['Mild', 'Medium', 'Hot', 'Extra Spicy'],
      default: 'Mild'
    },
    isAvailable: {
      type: Boolean,
      default: true
    },
    isPopular: {
      type: Boolean,
      default: false
    },
    isRecommended: {
      type: Boolean,
      default: false
    },
    tags: [String],
    keywords: [String]
  },
  {
    timestamps: true
  }
);

MenuItemSchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

module.exports = mongoose.model('MenuItem', MenuItemSchema);
