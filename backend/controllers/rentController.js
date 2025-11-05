const Rent = require('../models/rentModel.js');
const Resource = require('../models/resourceModel.js');

// @desc    Create a new rental request
// @route   POST /api/rentals/:resourceId
// @access  Private
const createRental = async (req, res) => {
  try {
    const resourceId = req.params.resourceId;
    const userId = req.user._id;

    // 1. Find the resource to get the owner's ID
    const resource = await Resource.findById(resourceId);
    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    // 2. Check if user is trying to rent their own item
    if (resource.user.toString() === userId.toString()) {
      return res.status(400).json({ message: 'You cannot rent your own item' });
    }

    // 3. Check if item is already requested/rented (simple check)
    const existingRental = await Rent.findOne({
      resource: resourceId,
      status: { $in: ['requested', 'confirmed'] },
    });

    if (existingRental) {
      return res.status(400).json({ message: 'Resource is not available' });
    }

    // 4. Create the rental record
    const rental = new Rent({
      user: userId,
      resource: resourceId,
      owner: resource.user, // The ID of the user who owns the resource
    });

    // 5. Optional: Update the resource to be 'unavailable'
    // resource.isAvailable = false;
    // await resource.save();

    await rental.save();
    res.status(201).json({ message: 'Rental request submitted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all of a user's active rentals
// @route   GET /api/rentals/myrentals
// @access  Private (For the dashboard)
const getMyRentals = async (req, res) => {
  try {
    // Find all rentals where the logged-in user is the renter
    const rentals = await Rent.find({ user: req.user._id })
      .populate('resource', 'name pricePerDay image') // Get details of the item
      .populate('owner', 'name phone'); // Get details of the item's owner

    res.status(200).json(rentals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createRental,
  getMyRentals,
};