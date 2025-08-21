import React, { useEffect, useState } from 'react';
import axios from 'axios';
import InvoiceForm from '../components/InvoiceForm';
import InvoiceList from '../components/InvoiceList';
import { generateInvoicePDF } from '../components/InvoicePDF';

function Invoices() {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [items, setItems] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [invoiceSaved, setInvoiceSaved] = useState(false);
  const [invoices, setInvoices] = useState([]);

  const token = localStorage.getItem('token');

  const fetchInitialData = async () => {
    try {
      const [custRes, prodRes, invRes] = await Promise.all([
        axios.get('http://localhost:5000/api/customers', {
          headers: { Authorization: token }
        }),
        axios.get('http://localhost:5000/api/products', {
          headers: { Authorization: token }
        }),
        axios.get('http://localhost:5000/api/invoices', {
          headers: { Authorization: token }
        }),
      ]);
      setCustomers(custRes.data);
      setProducts(prodRes.data);
      setInvoices(invRes.data);
    } catch (error) {
      console.error('Error loading data', error);
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, []);

  const handleGenerateInvoice = async () => {
    try {
      const invoiceData = {
  customer: selectedCustomer,
  items: items
    .filter(item => item.product && !isNaN(item.quantity) && Number(item.quantity) > 0)
    .map(item => ({
      product: item.product,
      quantity: Number(item.quantity)
    }))
};

console.log('Selected customer:', selectedCustomer);
console.log('Raw items:', items);
console.log('Cleaned invoice data:', invoiceData);

      console.log('Posting invoice data:', invoiceData);

      const response = await axios.post('http://localhost:5000/api/invoices', invoiceData, {
        headers: {
          Authorization: token
        }
      });

      console.log('Invoice created:', response.data);
      setInvoiceSaved(true);

      // Reset form
      setSelectedCustomer('');
      setItems([]);

      // Refresh invoice list
      fetchInitialData();

      // Hide success message after 3s
      setTimeout(() => setInvoiceSaved(false), 3000);

    } catch (error) {
      console.error('Error generating invoice', error.response?.data || error.message);
    }
  };

  const handleDownloadPDF = (invoice) => {
    generateInvoicePDF(invoice);
  };

  return (
    <div className="container mt-4">
      <h3>Generate Invoice</h3>

      <InvoiceForm
        customers={customers}
        products={products}
        items={items}
        setItems={setItems}
        selectedCustomer={selectedCustomer}
        setSelectedCustomer={setSelectedCustomer}
      />

      <button
        className="btn btn-success mt-4"
        onClick={handleGenerateInvoice}
        disabled={!selectedCustomer || items.length === 0}
      >
        Save Invoice
      </button>

      {invoiceSaved && (
        <div className="alert alert-success mt-3">
          Invoice generated and saved successfully!
        </div>
      )}

      {invoices && invoices.length > 0 ? (
        <InvoiceList
          invoices={invoices}
          customers={customers}
          products={products}
          onDownload={handleDownloadPDF}
        />
      ) : (
        <p className="mt-4">No invoices found or still loading...</p>
      )}
    </div>
  );
}

export default Invoices;
