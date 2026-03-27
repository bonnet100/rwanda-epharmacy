const express = require('express');
const router = express.Router();
const medicineController = require('../controllers/medicineController');

// This maps to: POST http://localhost:5000/api/medicines
router.post('/', medicineController.addMedicine);

// This maps to: GET http://localhost:5000/api/medicines
router.get('/', medicineController.getAllMedicines);

module.exports = router;