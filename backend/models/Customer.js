const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  name: String,
  gstin: String,
  address: String,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Customer', customerSchema);
