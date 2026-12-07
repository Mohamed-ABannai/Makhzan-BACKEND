const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema(
  {
    shopName: {
      type: String,
      trim: true,
      required: true,
    },
    contactName: {
      type: String,
      trim: true,
      required: true,
    },
    phone: {
      type: String,
      trim: true,
      required: true,
    },
    address: {
      type: String,
      trim: true,
      required: true,
    },
  },
  { timestamps: true }
);

const Customer = mongoose.model('Customer', customerSchema);
module.exports = Customer;