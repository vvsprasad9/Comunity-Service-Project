const mongoose = require('mongoose');

const enrollmentSchema = new mongoose.Schema(
  {
    // The user who is enrolling
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    // The training they are enrolling in
    training: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Training',
    },
    status: {
      type: String,
      required: true,
      enum: ['pending', 'confirmed', 'completed'],
      default: 'pending',
    },
  },
  {
    timestamps: true, // Shows when they enrolled
  }
);

const Enrollment = mongoose.model('Enrollment', enrollmentSchema);

module.exports = Enrollment;