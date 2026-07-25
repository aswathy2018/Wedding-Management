const Payment = require('../models/Payment');

class PaymentRepository {
  async create(data) { return await Payment.create(data); }
  async findById(id) { return await Payment.findById(id).populate('customer booking'); }
  async findByCustomer(customerId) { return await Payment.find({ customer: customerId }); }
  async findAll() { return await Payment.find().populate('customer booking'); }
}

module.exports = new PaymentRepository();
