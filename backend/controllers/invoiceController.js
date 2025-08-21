const Invoice = require('../models/Invoice');
const Product = require('../models/Product');
const mongoose = require('mongoose');

exports.createInvoice = async (req, res) => {
  try {
    const { customer, items } = req.body;
    console.log('✅ Incoming invoice data:', req.body);

    if (!customer || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ msg: 'Customer and at least one item are required.' });
    }

    let totalAmount = 0;
    let gstAmount = 0;
    const invoiceItems = [];

    for (const item of items) {
      console.log('🔍 Processing item:', item);

      // ✅ Validate product ID
      if (!mongoose.Types.ObjectId.isValid(item.product)) {
        console.error(`❌ Invalid product ID: ${item.product}`);
        return res.status(400).json({ msg: `Invalid product ID: ${item.product}` });
      }

      // ✅ Fetch product from DB
      const product = await Product.findById(item.product);
      if (!product) {
        console.error(`❌ Product not found: ${item.product}`);
        return res.status(404).json({ msg: `Product not found: ${item.product}` });
      }

      // ✅ Convert & validate numbers
      const quantity = Number(item.quantity);
      const price = Number(product.price);
      const gstRate = Number(product.gst);

      if (isNaN(quantity) || isNaN(price) || isNaN(gstRate)) {
        console.error('❌ Invalid number in item:', { quantity, price, gstRate });
        return res.status(400).json({ msg: 'Invalid number in product or quantity' });
      }

      const itemTotal = price * quantity;
      const gstAmt = (gstRate / 100) * itemTotal;

      totalAmount += itemTotal;
      gstAmount += gstAmt;

      invoiceItems.push({
        product: product._id,
        quantity,
        name: product.name,
        price: product.price,
        gst: product.gst
      });
    }

    const grandTotal = totalAmount + gstAmount;

    // ✅ Create and save the invoice
    const invoice = new Invoice({
      customer,
      items: invoiceItems,
      totalAmount,
      gstAmount,
      grandTotal,
      userId: req.user
    });

    await invoice.save();
    console.log('✅ Invoice saved successfully:', invoice);

    res.status(201).json(invoice);
  } catch (err) {
    console.error('❌ Invoice creation error:', err);
    res.status(500).json({ msg: err.message || 'Server error while creating invoice' });
  }
};

exports.getInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find({ userId: req.user })
      .populate('customer')
      .populate('items.product');

    res.json(invoices);
  } catch (err) {
    console.error('❌ Error fetching invoices:', err);
    res.status(500).json({ msg: err.message || 'Error loading invoices' });
  }
};
