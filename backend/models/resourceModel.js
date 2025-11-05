const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema(
  {
    // Link to the user who owns/shares this resource
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User', // This links it to the User model
    },
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    // Based on your 'Rent Price (per day)' field
    pricePerDay: {
      type: Number,
      required: true,
      default: 0,
    },
    // We'll need an image later, but let's start with this
    image: {
      type: String,
      required: false, // Set to false for now
      default: '/images/placeholder.jpg',
    },
    isAvailable: {
      type: Boolean,
      required: true,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Resource = mongoose.model('Resource', resourceSchema);

module.exports = Resource;