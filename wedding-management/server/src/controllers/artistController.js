const artistService = require('../services/artistService');

class ArtistController {
  async createArtist(req, res, next) {
    try {
      const artist = await artistService.createArtist(req.body);
      return res.status(201).json({ success: true, data: artist });
    } catch (error) { next(error); }
  }

  async getAllArtists(req, res, next) {
    try {
      const artists = await artistService.getAllArtists();
      return res.status(200).json({ success: true, data: artists });
    } catch (error) { next(error); }
  }

  async getArtistById(req, res, next) {
    try {
      const artist = await artistService.getArtist(req.params.id);
      return res.status(200).json({ success: true, data: artist });
    } catch (error) { next(error); }
  }
}

module.exports = new ArtistController();
