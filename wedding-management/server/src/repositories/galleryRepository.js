const Gallery = require('../models/Gallery');

class GalleryRepository {
  async create(data) { return await Gallery.create(data); }
  async findAll() { return await Gallery.find(); }
  async delete(id) { return await Gallery.findByIdAndDelete(id); }
}

module.exports = new GalleryRepository();
