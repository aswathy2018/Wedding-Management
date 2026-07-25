const Artist = require('../models/Artist');

class ArtistRepository {
  async create(data) { return await Artist.create(data); }
  async findById(id) { return await Artist.findById(id).populate('user', 'name email phone avatar'); }
  async findAll() { return await Artist.find().populate('user', 'name email phone avatar'); }
  async findByCategory(category) { return await Artist.find({ category }).populate('user', 'name email phone avatar'); }
  async update(id, data) { return await Artist.findByIdAndUpdate(id, data, { new: true }); }
}

module.exports = new ArtistRepository();
