const mongoose = require('mongoose');
const slugify = require('slugify');

const RestaurantSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },
    name: {
      type: String,
      required: [true, 'Please add a restaurant name'],
      trim: true
    },
    slug: {
      type: String,
      unique: true
    },
    description: {
      type: String,
      default: ''
    },
    logo: {
      type: String,
      default: ''
    },
    banner: {
      type: String,
      default: ''
    },
    address: {
      type: String,
      default: ''
    },
    googleMapsUrl: {
      type: String,
      default: ''
    },
    whatsappNumber: {
      type: String,
      default: ''
    },
    openingHours: {
      type: String,
      default: '11:00 AM - 11:00 PM'
    },
    deliveryCharges: {
      type: Number,
      default: 40
    },
    taxPercentage: {
      type: Number,
      default: 5
    },
    currency: {
      type: String,
      default: '₹'
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

// Create restaurant slug from name before saving
RestaurantSchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = slugify(this.name, { lower: true, strict: true }) + '-' + Math.floor(1000 + Math.random() * 9000);
  }
  next();
});

module.exports = mongoose.model('Restaurant', RestaurantSchema);
