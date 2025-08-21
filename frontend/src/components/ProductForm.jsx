import React, { useState } from 'react';

function ProductForm({ onSubmit }) {
  const [form, setForm] = useState({ name: '', price: '', gst: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ name: '', price: '', gst: '' }); // ✅ reset to 'gst'
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-2">
        <input
          className="form-control"
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>
      <div className="mb-2">
        <input
          className="form-control"
          name="price"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
        />
      </div>
      <div className="mb-3">
        <input
          className="form-control"
          name="gst"
          type="number"
          placeholder="GST Rate (%)"
          value={form.gst} // ✅ correct field name
          onChange={handleChange}
          required
        />
      </div>
      <button className="btn btn-secondary">Add Product</button>
    </form>
  );
}

export default ProductForm;
