const Product = require('../models/Product');

// Add product
exports.createProduct = async (req, res) => {
  try {
    let { name, price, gst } = req.body;

    // 🔍 Validate and sanitize GST
    if (typeof gst === 'string') {
      gst = parseFloat(gst.replace('%', '').trim());
    }

    if (isNaN(gst)) {
      return res.status(400).json({ msg: 'Invalid GST value' });
    }

    const product = new Product({
      name,
      price: Number(price),
      gst,
      userId: req.user
    });

    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Update product
exports.updateProduct = async (req, res) => {
  try {
    let { name, price, gst } = req.body;

    // 🔍 Validate and sanitize GST
    if (typeof gst === 'string') {
      gst = parseFloat(gst.replace('%', '').trim());
    }

    if (isNaN(gst)) {
      return res.status(400).json({ msg: 'Invalid GST value' });
    }

    const updated = await Product.findOneAndUpdate(
      { _id: req.params.id, userId: req.user },
      { name, price: Number(price), gst },
      { new: true }
    );

    if (!updated) return res.status(404).json({ msg: 'Product not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


// Get all products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find({ userId: req.user });
    res.json(products);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


// Delete product
exports.deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findOneAndDelete({ _id: req.params.id, userId: req.user });
    if (!deleted) return res.status(404).json({ msg: 'Product not found' });
    res.json({ msg: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
