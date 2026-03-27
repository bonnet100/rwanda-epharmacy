const express = require('express');
const governmentController = require('../controllers/governmentController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);
router.use(roleMiddleware(['government']));

router.get('/analytics', governmentController.getAnalytics);
router.get('/shortages', governmentController.getStockShortages);
router.get('/distribution', governmentController.getMedicineDistribution);
router.get('/pharmacy-stats', governmentController.getPharmacyStats);

module.exports = router;
