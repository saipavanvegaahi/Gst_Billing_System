import React from 'react';

function InvoiceForm({ customers, products, items, setItems, selectedCustomer, setSelectedCustomer }) {
  const handleAddItem = () => {
    setItems([...items, { product: '', quantity: 1 }]);
  };

  const handleItemChange = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  const getTotal = () => {
  return items.reduce((total, item) => {
    const prod = products.find(p => p._id === item.product);
    if (!prod) return total;
    const itemTotal = prod.price * item.quantity;
    const gstAmount = itemTotal * (prod.gst / 100); // ✅ correct field name
    return total + itemTotal + gstAmount;
  }, 0);
};


  return (
    <>
      <div className="mb-3">
        <label>Select Customer:</label>
        <select
          className="form-control"
          value={selectedCustomer}
          onChange={e => setSelectedCustomer(e.target.value)}
        >
          <option value="">-- Select --</option>
          {customers.map(c => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>
      </div>

      <h5 className="mt-4">Items</h5>
      {items.map((item, index) => (
        <div className="row mb-2" key={index}>
          <div className="col-md-6">
            <select
              className="form-control"
              value={item.product}
              onChange={e => handleItemChange(index, 'product', e.target.value)}
            >
              <option value="">-- Product --</option>
              {products.map(p => (
                <option key={p._id} value={p._id}>{p.name}</option>
              ))}
            </select>
          </div>
          <div className="col-md-3">
            <input
              type="number"
              className="form-control"
              min="1"
              value={item.quantity}
              onChange={e => handleItemChange(index, 'quantity', Number(e.target.value))}
            />
          </div>
        </div>
        
      ))}
      
      <button className="btn btn-secondary" onClick={handleAddItem}>Add Item</button>

      <h4 className="mt-4">Total: ₹{getTotal().toFixed(2)}</h4>
    </>
  );
}

export default InvoiceForm;
