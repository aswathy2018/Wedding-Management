const reviewService = require('../services/reviewService');

class ReviewController {
  async createReview(req, res, next) {
    try {
      const review = await reviewService.createReview({ customer: req.user.id, ...req.body });
      return res.status(201).json({ success: true, data: review });
    } catch (error) { next(error); }
  }

  async getAllReviews(req, res, next) {
    try {
      const reviews = await reviewService.getAllReviews();
      return res.status(200).json({ success: true, data: reviews });
    } catch (error) { next(error); }
  }
}

module.exports = new ReviewController();
