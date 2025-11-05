const mongoose = require('mongoose');

const trainingSchema = new mongoose.Schema(
  {
    // The 'Trainer' user who created this session
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    title: {
      type: String,
      required: true,
    },
    // We can get the trainer's name from the 'user' ref,
    // but your HTML shows 'Trainer: Ramesh Kumar',
    // so let's store it for simplicity.
    trainerName: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: false,
    },
    fee: {
      type: Number,
      required: true,
      default: 0,
    },
    image: {
      type: String,
      required: false,
      default: '/images/training_placeholder.jpg',
    },
  },
  {
    timestamps: true,
  }
);

const Training = mongoose.model('Training', trainingSchema);

module.exports = Training;