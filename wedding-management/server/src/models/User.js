const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    phone: { type: String, default: '' },
    role: {
      type: String,
      // customer = Bride / Groom, artist = Staff / Makeup Artist, admin = Admin
      enum: ['customer', 'artist', 'admin'],
      default: 'customer',
    },
    // Only relevant when role === 'artist'
    specialization: {
      type: String,
      enum: ['Makeup Artist', 'Photographer', 'Decorator', 'DJ', 'Catering', 'Other', ''],
      default: '',
    },
    avatar: { type: String, default: '' },
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
