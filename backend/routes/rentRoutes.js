const express = require('express');
const router = express.Router();
const { createRental, getMyRentals } = require('../controllers/rentController.js');
const { protect } = require('../middleware/authMiddleware.js');

// --- Private Routes (Need to be logged in) ---

// GET /api/rentals/myrentals (For the dashboard.html "Active Rentals")
router.get('/myrentals', protect, getMyRentals);

// POST /api/rentals/:resourceId (For the 'Rent Now' button on rent.html)
router.post('/:resourceId', protect, createRental);

module.exports = router;