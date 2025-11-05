const express = require('express');
const router = express.Router();
const {
  createResource,
  getResources,
  getMyResources,
} = require('../controllers/resourceController.js');
const { protect } = require('../middleware/authMiddleware.js');

// --- Public Routes ---
// GET /api/resources (For the rent.html page)
router.get('/', getResources);

// --- Private Routes (Need to be logged in) ---
// POST /api/resources (For the share.html form)
router.post('/', protect, createResource);

// GET /api/resources/myresources (For the dashboard.html page)
router.get('/myresources', protect, getMyResources);

module.exports = router;