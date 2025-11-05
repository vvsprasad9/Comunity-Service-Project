const mongoose = require('mongoose');

const rentSchema = new mongoose.Schema(
  {
    // The user who is renting the item
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    // The resource item being rented
    resource: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Resource',
    },
    // We might also want to track the owner
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    status: {
      type: String,
      required: true,
      enum: ['requested', 'confirmed', 'returned', 'cancelled'],
      default: 'requested',
    },
    // You can add rental dates later if needed
    // rentDate: { type: Date, required: true },
    // returnDate: { type: Date, required: true },
  },
  {
    timestamps: true, // Shows when the rental was requested
  }
);

const Rent = mongoose.model('Rent', rentSchema);

module.exports = Rent;