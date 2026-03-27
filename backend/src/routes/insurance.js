const express = require('express');
const insuranceController = require('../controllers/insuranceController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);
router.use(roleMiddleware(['insurance']));

router.post('/profile', insuranceController.createProfile);
router.get('/profile', insuranceController.getProfile);
router.put('/profile', insuranceController.updateProfile);
router.get('/list', insuranceController.listAllInsurance);

router.get('/claims', insuranceController.listClaims);
router.patch('/claims/:claimId', insuranceController.updateClaimStatus);

module.exports = router;
