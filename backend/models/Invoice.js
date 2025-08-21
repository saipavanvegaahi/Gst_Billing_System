const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
  items: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      quantity: Number,
      name: String,      // ✅ Save product name at time of invoice
      price: Number,     // ✅ Save price snapshot
      gst: Number        // ✅ Save GST snapshot
    }
  ],
  totalAmount: Number,
  gstAmount: Number,
  grandTotal: Number,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Invoice', invoiceSchema);
