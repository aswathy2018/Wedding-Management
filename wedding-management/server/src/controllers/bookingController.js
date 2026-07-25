const bookingService = require('../services/bookingService');

class BookingController {
  async createBooking(req, res, next) {
    try {
      const booking = await bookingService.createBooking(req.user.id, req.body);
      return res.status(201).json({ success: true, message: 'Booking created', data: booking });
    } catch (error) { next(error); }
  }

  async getMyBookings(req, res, next) {
    try {
      const bookings = await bookingService.getCustomerBookings(req.user.id);
      return res.status(200).json({ success: true, data: bookings });
    } catch (error) { next(error); }
  }

  async getAllBookings(req, res, next) {
    try {
      const bookings = await bookingService.getAllBookings();
      return res.status(200).json({ success: true, data: bookings });
    } catch (error) { next(error); }
  }

  async updateStatus(req, res, next) {
    try {
      const booking = await bookingService.updateStatus(req.params.id, req.body.status);
      return res.status(200).json({ success: true, message: 'Booking status updated', data: booking });
    } catch (error) { next(error); }
  }
}

module.exports = new BookingController();
