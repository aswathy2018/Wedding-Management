const reviewRepository = require('../repositories/reviewRepository');

class ReviewService {
  async createReview(data) { return await reviewRepository.create(data); }
  async getArtistReviews(artistId) { return await reviewRepository.findByArtist(artistId); }
  async getAllReviews() { return await reviewRepository.findAll(); }
}

module.exports = new ReviewService();
