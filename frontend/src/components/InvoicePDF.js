import jsPDF from 'jspdf';
import 'jspdf-autotable';

export const generateInvoicePDF = (invoice) => {
  const doc = new jsPDF();

  const customer = invoice.customer || { name: 'Unknown', address: '', gstin: '' };
  const items = invoice.items || [];

  const rows = items.map(item => {
    const product = item.product || {};
    const name = product.name || 'Unknown';
    const qty = item.quantity || 0;
    const price = product.price || 0;
    const gst = product.gst || 0;

    const itemTotal = price * qty;
    const gstAmount = (itemTotal * gst) / 100;
    const total = itemTotal + gstAmount;

    return [
      name,
      qty,
      `₹${price.toFixed(2)}`,
      `${gst}%`,
      `₹${gstAmount.toFixed(2)}`,
      `₹${total.toFixed(2)}`
    ];
  });

  const grandTotal = rows.reduce((sum, row) => {
    const totalStr = row[5].replace('₹', '');
    return sum + parseFloat(totalStr);
  }, 0);

  doc.setFontSize(16);
  doc.text('GST Invoice', 14, 20);

  doc.setFontSize(12);
  doc.text(`Customer: ${customer.name}`, 14, 30);
  doc.text(`Address: ${customer.address}`, 14, 36);
  doc.text(`GSTIN: ${customer.gstin}`, 14, 42);
  doc.text(`Date: ${new Date(invoice.createdAt).toLocaleDateString()}`, 14, 48);

  doc.autoTable({
    startY: 60,
    head: [['Product', 'Qty', 'Price', 'GST %', 'GST Amt', 'Total']],
    body: rows,
  });

  const finalY = doc.lastAutoTable.finalY || 75;
  doc.setFontSize(14);
  doc.text(`Grand Total: ₹${grandTotal.toFixed(2)}`, 14, finalY + 10);

  doc.save(`Invoice_${invoice._id}.pdf`);
};
