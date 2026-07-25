const paymentService = require('../services/paymentService');

class PaymentController {
  async createPayment(req, res, next) {
    try {
      const payment = await paymentService.createPayment({ customer: req.user.id, ...req.body });
      return res.status(201).json({ success: true, data: payment });
    } catch (error) { next(error); }
  }

  async getAllPayments(req, res, next) {
    try {
      const payments = await paymentService.getAllPayments();
      return res.status(200).json({ success: true, data: payments });
    } catch (error) { next(error); }
  }
}

module.exports = new PaymentController();
