const Training = require('../models/trainingModel.js');
const Enrollment = require('../models/enrollmentModel.js');

// @desc    Get all available training sessions
// @route   GET /api/trainings
// @access  Public
const getTrainings = async (req, res) => {
  try {
    const trainings = await Training.find({});
    res.status(200).json(trainings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new training session
// @route   POST /api/trainings
// @access  Private (We can add a check for 'trainer' role later)
const createTraining = async (req, res) => {
  try {
    const { title, description, fee } = req.body;

    const training = new Training({
      title,
      description,
      fee,
      trainerName: req.user.name, // Get name from logged-in user
      user: req.user._id, // Get ID from logged-in user
    });

    const createdTraining = await training.save();
    res.status(201).json(createdTraining);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Enroll a user in a training
// @route   POST /api/trainings/:id/enroll
// @access  Private
const enrollInTraining = async (req, res) => {
  try {
    const trainingId = req.params.id;
    const userId = req.user._id;

    // Check if training exists
    const training = await Training.findById(trainingId);
    if (!training) {
      return res.status(404).json({ message: 'Training not found' });
    }

    // Check if user is already enrolled
    const alreadyEnrolled = await Enrollment.findOne({
      user: userId,
      training: trainingId,
    });

    if (alreadyEnrolled) {
      return res.status(400).json({ message: 'Already enrolled' });
    }

    // Create new enrollment
    const enrollment = new Enrollment({
      user: userId,
      training: trainingId,
    });

    await enrollment.save();
    res.status(201).json({ message: 'Enrolled successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all of a user's enrollments
// @route   GET /api/trainings/myenrollments
// @access  Private
const getMyEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ user: req.user._id }).populate(
      'training',
      'title trainerName fee'
    );
    res.status(200).json(enrollments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getTrainings,
  createTraining,
  enrollInTraining,
  getMyEnrollments,
};