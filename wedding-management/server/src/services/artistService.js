const artistRepository = require('../repositories/artistRepository');

class ArtistService {
  async createArtist(data) { return await artistRepository.create(data); }
  async getArtist(id) { return await artistRepository.findById(id); }
  async getAllArtists() { return await artistRepository.findAll(); }
  async getArtistsByCategory(cat) { return await artistRepository.findByCategory(cat); }
  async updateArtist(id, data) { return await artistRepository.update(id, data); }
}

module.exports = new ArtistService();
