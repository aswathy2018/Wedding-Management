const galleryRepository = require('../repositories/galleryRepository');

class GalleryService {
  async createGalleryItem(data) { return await galleryRepository.create(data); }
  async getAllGalleryItems() { return await galleryRepository.findAll(); }
  async deleteGalleryItem(id) { return await galleryRepository.delete(id); }
}

module.exports = new GalleryService();
