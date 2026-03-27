const express = require('express');
const patientController = require('../controllers/patientController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);
router.use(roleMiddleware(['patient']));

router.get('/search', patientController.searchMedicines);
router.get('/price-comparison/:medicineId', patientController.getPriceComparison);
router.get('/pharmacies', patientController.listPharmacies);
router.get('/pharmacies/:pharmacyId', patientController.getPharmacyDetails);
router.get('/pharmacies/:pharmacyId/medicines/:medicineId', patientController.getMedicineByPharmacy);
router.post('/reminder', patientController.registerForReminder);

module.exports = router;
