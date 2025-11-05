const Resource = require('../models/resourceModel.js');

// @desc    Create a new resource
// @route   POST /api/resources
// @access  Private (Only logged-in users can share)
const createResource = async (req, res) => {
  try {
    const { name, description, pricePerDay } = req.body;

    const resource = new Resource({
      name,
      description,
      pricePerDay,
      user: req.user._id, // 'req.user' comes from our 'protect' middleware
    });

    const createdResource = await resource.save();
    res.status(201).json(createdResource);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all available resources
// @route   GET /api/resources
// @access  Public (Everyone can see items for rent)
const getResources = async (req, res) => {
  try {
    // Find all resources where isAvailable is true
    const resources = await Resource.find({ isAvailable: true }).populate(
      'user',
      'name location'
    );
    res.status(200).json(resources);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get resources for a specific user
// @route   GET /api/resources/myresources
// @access  Private (For the dashboard)
const getMyResources = async (req, res) => {
  try {
    const resources = await Resource.find({ user: req.user._id });
    res.status(200).json(resources);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createResource,
  getResources,
  getMyResources,
};