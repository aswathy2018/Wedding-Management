const express = require('express');
const reviewController = require('../controllers/reviewController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/', reviewController.getAllReviews);
router.post('/', authMiddleware, reviewController.createReview);

module.exports = router;
