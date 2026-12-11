
const express = require('express');
const router = express.Router();

const {
    getDashboardStats
} = require('../controllers/dashboardController');

// Get overall college statistics
router.get('/stats', getDashboardStats);

module.exports = router;
