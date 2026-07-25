const bookingRepository = require('../repositories/bookingRepository');

class BookingService {
  async createBooking(customerId, data) { return await bookingRepository.create({ customer: customerId, ...data }); }
  async getBooking(id) { return await bookingRepository.findById(id); }
  async getCustomerBookings(customerId) { return await bookingRepository.findByCustomer(customerId); }
  async getArtistBookings(artistId) { return await bookingRepository.findByArtist(artistId); }
  async getAllBookings() { return await bookingRepository.findAll(); }
  async updateStatus(id, status) { return await bookingRepository.updateStatus(id, status); }
}

module.exports = new BookingService();
