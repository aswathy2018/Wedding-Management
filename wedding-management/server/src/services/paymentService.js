const paymentRepository = require('../repositories/paymentRepository');

class PaymentService {
  async createPayment(data) { return await paymentRepository.create(data); }
  async getPayment(id) { return await paymentRepository.findById(id); }
  async getCustomerPayments(customerId) { return await paymentRepository.findByCustomer(customerId); }
  async getAllPayments() { return await paymentRepository.findAll(); }
}

module.exports = new PaymentService();
