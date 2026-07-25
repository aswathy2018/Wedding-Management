const Package = require('../models/Package');

class PackageRepository {
  async create(data) { return await Package.create(data); }
  async findById(id) { return await Package.findById(id); }
  async findAll() { return await Package.find(); }
  async update(id, data) { return await Package.findByIdAndUpdate(id, data, { new: true }); }
  async delete(id) { return await Package.findByIdAndDelete(id); }
}

module.exports = new PackageRepository();
