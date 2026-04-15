
import express from 'express';
import path from 'path';
import fs from 'fs';
import Order from '../models/orderModel.js'; // adjust path as needed
import generateInvoice from '../utils/invoiceGenerator.js';

const router = express.Router();

router.get('/:orderId', async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId);

    if (!order) return res.status(404).send('Order not found');

    const filePath = path.resolve(`./invoices/invoice-${order._id}.pdf`);
    generateInvoice(order, filePath);

    // Wait for PDF to be fully generated
    setTimeout(() => {
      res.download(filePath, `invoice-${order._id}.pdf`, () => {
        fs.unlinkSync(filePath); // clean up after sending
      });
    }, 1000); // simple delay to ensure file is written
  } catch (err) {
    res.status(500).send('Error generating invoice');
  }
});

export default router;
