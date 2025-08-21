import React from 'react';

function InvoiceList({ invoices, onDownload }) {
  if (!invoices.length) return <p className="mt-4">No invoices found.</p>;

  return (
    <div className="mt-5">
      <h4>Past Invoices</h4>
      {invoices.map((invoice, index) => (
        <div className="card mb-3" key={invoice._id}>
          <div className="card-body">
            <h5>
              Invoice #{index + 1} - {invoice.customer?.name || 'Unknown Customer'}
            </h5>
            <ul className="list-group">
              {invoice.items.map((item, idx) => {
                const product = item.product;
                const price = product?.price || 0;
                const gst = product?.gst || 0;
                const qty = item.quantity;
                const total = price * qty + (price * qty * gst) / 100;

                return (
                  <li className="list-group-item" key={idx}>
                    {product?.name || 'Unknown Product'} - Qty: {qty}, Price: ₹{price.toFixed(2)}, GST: {gst}%, Total: ₹{total.toFixed(2)}
                  </li>
                );
              })}
            </ul>
            <button
              className="btn btn-outline-primary btn-sm mt-2"
              onClick={() => onDownload(invoice)}
            >
              Download PDF
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default InvoiceList;
