const userRepository = require('../repositories/userRepository');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const env = require('../config/env');

class AuthService {
  async register(userData) {
    const { name, email, password, role, phone, specialization } = userData;

    // Validate required fields
    if (!name || !email || !password) {
      throw new Error('Name, email and password are required');
    }

    // Validate role
    const validRoles = ['customer', 'artist'];
    if (role && !validRoles.includes(role)) {
      throw new Error('Invalid role. Must be customer or artist');
    }

    // If artist, specialization is required
    if (role === 'artist' && !specialization) {
      throw new Error('Specialization is required for staff / makeup artists');
    }

    const existing = await userRepository.findByEmail(email);
    if (existing) throw new Error('Email already registered');

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await userRepository.create({
      name,
      email,
      password: hashedPassword,
      phone: phone || '',
      role: role || 'customer',
      specialization: role === 'artist' ? (specialization || '') : '',
    });

    const token = jwt.sign({ id: user._id, role: user.role }, env.jwtSecret, {
      expiresIn: env.jwtExpiresIn,
    });

    // Return user without password
    const userObj = user.toObject();
    delete userObj.password;

    return { user: userObj, token };
  }

  async login(email, password) {
    if (!email || !password) {
      throw new Error('Email and password are required');
    }

    const user = await userRepository.findByEmail(email);
    if (!user) throw new Error('Invalid email or password');

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error('Invalid email or password');

    const token = jwt.sign({ id: user._id, role: user.role }, env.jwtSecret, {
      expiresIn: env.jwtExpiresIn,
    });

    // Return user without password
    const userObj = user.toObject();
    delete userObj.password;

    return { user: userObj, token };
  }

  async getMe(userId) {
    const user = await userRepository.findById(userId); // already excludes password
    if (!user) throw new Error('User not found');
    return user;
  }
}

module.exports = new AuthService();
