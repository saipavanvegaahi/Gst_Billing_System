const Customer = require('../models/Customer');

// Add a new customer
exports.createCustomer = async (req, res) => {
  try {
    const customer = new Customer({ ...req.body, userId: req.user });
    await customer.save();
    res.status(201).json(customer);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Get all customers for logged-in user
exports.getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find({ userId: req.user });
    res.json(customers);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Update customer
exports.updateCustomer = async (req, res) => {
  try {
    const updated = await Customer.findOneAndUpdate(
      { _id: req.params.id, userId: req.user },
      req.body,
      { new: true }
    );
    if (!updated) return res.status(404).json({ msg: 'Customer not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Delete customer
exports.deleteCustomer = async (req, res) => {
  try {
    const deleted = await Customer.findOneAndDelete({ _id: req.params.id, userId: req.user });
    if (!deleted) return res.status(404).json({ msg: 'Customer not found' });
    res.json({ msg: 'Customer deleted' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
