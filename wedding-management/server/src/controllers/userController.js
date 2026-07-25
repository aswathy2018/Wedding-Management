const userService = require('../services/userService');

class UserController {
  async getProfile(req, res, next) {
    try {
      const user = await userService.getProfile(req.user.id);
      return res.status(200).json({ success: true, data: user });
    } catch (error) { next(error); }
  }

  async getAllUsers(req, res, next) {
    try {
      const users = await userService.getAllUsers();
      return res.status(200).json({ success: true, data: users });
    } catch (error) { next(error); }
  }

  async updateProfile(req, res, next) {
    try {
      const updated = await userService.updateProfile(req.user.id, req.body);
      return res.status(200).json({ success: true, message: 'Profile updated', data: updated });
    } catch (error) { next(error); }
  }

  async deleteUser(req, res, next) {
    try {
      await userService.deleteUser(req.params.id);
      return res.status(200).json({ success: true, message: 'User deleted' });
    } catch (error) { next(error); }
  }
}

module.exports = new UserController();
