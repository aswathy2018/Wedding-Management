const mongoose = require('mongoose');

const artistSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    category: { type: String, required: true }, // e.g., Photographer, Makeup Artist, Decorator, DJ
    bio: { type: String, default: '' },
    experienceYears: { type: Number, default: 0 },
    pricing: { type: Number, required: true },
    portfolio: [{ type: String }],
    availability: [{ type: Date }],
    rating: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Artist', artistSchema);
