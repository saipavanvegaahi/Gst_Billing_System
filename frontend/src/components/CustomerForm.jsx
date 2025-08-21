import React, { useState } from 'react';

function CustomerForm({ onSubmit }) {
  const [form, setForm] = useState({ name: '', gstin: '', address: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ name: '', gstin: '', address: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-2">
        <input
          className="form-control"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>
      <div className="mb-2">
        <input
          className="form-control"
          name="gstin"
          placeholder="GSTIN"
          value={form.gstin}
          onChange={handleChange}
          required
        />
      </div>
      <div className="mb-3">
        <input
          className="form-control"
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
          required
        />
      </div>
      <button className="btn btn-primary">Add Customer</button>
    </form>
  );
}

export default CustomerForm;
