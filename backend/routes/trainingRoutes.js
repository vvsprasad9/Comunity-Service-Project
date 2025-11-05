const express = require('express');
const router = express.Router();
const {
  getTrainings,
  createTraining,
  enrollInTraining,
  getMyEnrollments,
} = require('../controllers/trainingController.js');
const { protect } = require('../middleware/authMiddleware.js');

// --- Public Routes ---
// GET /api/trainings (For the training.html page)
router.get('/', getTrainings);

// --- Private Routes (Need to be logged in) ---
// GET /api/trainings/myenrollments (For the dashboard.html)
router.get('/myenrollments', protect, getMyEnrollments);

// POST /api/trainings (For 'trainer' role to create sessions)
router.post('/', protect, createTraining);

// POST /api/trainings/:id/enroll (For any user to enroll)
router.post('/:id/enroll', protect, enrollInTraining);

module.exports = router;