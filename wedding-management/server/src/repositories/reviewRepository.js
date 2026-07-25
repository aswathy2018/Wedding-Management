const Review = require('../models/Review');

class ReviewRepository {
  async create(data) { return await Review.create(data); }
  async findByArtist(artistId) { return await Review.find({ artist: artistId }).populate('customer', 'name avatar'); }
  async findAll() { return await Review.find().populate('customer artist'); }
}

module.exports = new ReviewRepository();
