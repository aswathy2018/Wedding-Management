const express = require('express');
const paymentController = require('../controllers/paymentController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();
router.use(authMiddleware);

router.post('/', paymentController.createPayment);
router.get('/', paymentController.getAllPayments);

module.exports = router;
