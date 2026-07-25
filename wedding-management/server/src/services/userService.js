const userRepository = require('../repositories/userRepository');

class UserService {
  async getProfile(userId) { return await userRepository.findById(userId); }
  async getAllUsers() { return await userRepository.findAll(); }
  async updateProfile(userId, data) { return await userRepository.update(userId, data); }
  async deleteUser(userId) { return await userRepository.delete(userId); }
}

module.exports = new UserService();
