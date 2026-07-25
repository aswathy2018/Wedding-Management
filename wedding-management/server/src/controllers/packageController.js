const packageService = require('../services/packageService');

class PackageController {
  async createPackage(req, res, next) {
    try {
      const pkg = await packageService.createPackage(req.body);
      return res.status(201).json({ success: true, data: pkg });
    } catch (error) { next(error); }
  }

  async getAllPackages(req, res, next) {
    try {
      const packages = await packageService.getAllPackages();
      return res.status(200).json({ success: true, data: packages });
    } catch (error) { next(error); }
  }

  async deletePackage(req, res, next) {
    try {
      await packageService.deletePackage(req.params.id);
      return res.status(200).json({ success: true, message: 'Package deleted' });
    } catch (error) { next(error); }
  }
}

module.exports = new PackageController();
