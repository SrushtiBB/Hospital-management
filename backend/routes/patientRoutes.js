const express = require('express');
const router = express.Router();
const { getPatients, registerPatient, updatePaymentStatus } = require('../controllers/patientController');

router.route('/').get(getPatients).post(registerPatient);
router.route('/:id/pay').patch(updatePaymentStatus);

module.exports = router;
