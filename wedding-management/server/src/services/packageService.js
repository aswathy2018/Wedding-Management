const packageRepository = require('../repositories/packageRepository');

class PackageService {
  async createPackage(data) { return await packageRepository.create(data); }
  async getPackage(id) { return await packageRepository.findById(id); }
  async getAllPackages() { return await packageRepository.findAll(); }
  async updatePackage(id, data) { return await packageRepository.update(id, data); }
  async deletePackage(id) { return await packageRepository.delete(id); }
}

module.exports = new PackageService();
