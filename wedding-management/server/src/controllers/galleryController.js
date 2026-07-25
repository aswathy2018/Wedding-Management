const galleryService = require('../services/galleryService');

class GalleryController {
  async createGalleryItem(req, res, next) {
    try {
      const item = await galleryService.createGalleryItem(req.body);
      return res.status(201).json({ success: true, data: item });
    } catch (error) { next(error); }
  }

  async getAllGalleryItems(req, res, next) {
    try {
      const items = await galleryService.getAllGalleryItems();
      return res.status(200).json({ success: true, data: items });
    } catch (error) { next(error); }
  }
}

module.exports = new GalleryController();
