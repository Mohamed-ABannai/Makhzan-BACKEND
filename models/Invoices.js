const mongoose = require('mongoose');
const invoiceItemSchema = require('./Invoices_item');

const invoicesSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Customer',
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    items: {
      type: [invoiceItemSchema],
      validate: {
        validator: (arr) => arr.length > 0,
        message: 'An invoice must contain at least one item.',
      },
    },
  },
  { timestamps: true }
);

const Invoices = mongoose.model('Invoices', invoicesSchema);
module.exports = Invoices;