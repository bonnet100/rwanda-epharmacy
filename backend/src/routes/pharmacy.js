const express = require('express');
const router = express.Router();
const pharmacyController = require('../controllers/pharmacyController');

// This matches the pharmacy profile logic in your controller
// Ensure getPharmacyProfile exists in your pharmacyController.js!
router.get('/profile', pharmacyController.getPharmacyProfile);

module.exports = router;