
import PDFDocument from 'pdfkit';
import fs from 'fs';

const generateInvoice = (order, path) => {
  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream(path));

  doc.fontSize(20).text('INVOICE', { align: 'center' });
  doc.moveDown();

  doc.fontSize(12).text(`Order ID: ${order._id}`);
  doc.text(`Customer Name: ${order.customerName}`);
  doc.text(`Email: ${order.customerEmail}`);
  doc.text(`Amount: $${order.totalAmount}`);
  doc.text(`Payment Method: ${order.paymentMethod}`);
  doc.text(`Date: ${new Date(order.createdAt).toLocaleString()}`);

  doc.end();
};

export default generateInvoice;
