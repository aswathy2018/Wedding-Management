const Booking = require('../models/Booking');

class BookingRepository {
  async create(data) { return await Booking.create(data); }
  async findById(id) { return await Booking.findById(id).populate('customer artist package'); }
  async findByCustomer(customerId) { return await Booking.find({ customer: customerId }).populate('artist package'); }
  async findByArtist(artistId) { return await Booking.find({ artist: artistId }).populate('customer package'); }
  async findAll() { return await Booking.find().populate('customer artist package'); }
  async updateStatus(id, status) { return await Booking.findByIdAndUpdate(id, { status }, { new: true }); }
}

module.exports = new BookingRepository();
