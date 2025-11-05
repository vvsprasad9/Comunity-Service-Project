const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  logoutUser,
  getUserProfile,
} = require('../controllers/userController.js');
const { protect } = require('../middleware/authMiddleware.js');

// Public routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Private routes (protected)
router.post('/logout', protect, logoutUser);
router.get('/profile', protect, getUserProfile); // For the dashboard

module.exports = router;