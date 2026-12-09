const router = require('express').Router();
const mongoose = require('mongoose');
const Invoices = require('../models/Invoices');
const Inventory = require('../models/Inventory');
const Customer = require('../models/Customer');
const verifyToken = require('../middleware/verifyToken');
const validateObjectId = require('../middleware/validateObjectId');

router.use(verifyToken);

router.get('/', async (req, res) => {
  try {
    const invoices = await Invoices.find()
      .populate('customer', 'shopName contactName phone')
      .populate('createdBy', 'username firstName lastName')
      .sort({ createdAt: -1 });

    return res.status(200).json(invoices);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.get('/:id', validateObjectId, async (req, res) => {
  try {
    const invoice = await Invoices.findById(req.params.id)
      .populate('customer', 'shopName contactName phone address')
      .populate('createdBy', 'username firstName lastName')
      .populate('items.inventory', 'name sku');

    if (!invoice) {
      return res.status(404).json({ message: 'Invoice not found.' });
    }

    return res.status(200).json(invoice);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.post('/', async (req, res) => {

  try {
    const { customer, items } = req.body;

    if (!customer || !Array.isArray(items) || items.length === 0) {
      return res
        .status(400)
        .json({ message: 'Customer and at least one item are required.' });
    }

    if (!mongoose.Types.ObjectId.isValid(customer)) {
      return res.status(400).json({ message: 'Invalid customer ID format.' });
    }

    const foundCustomer = await Customer.findById(customer);
    if (!foundCustomer) {
      return res.status(404).json({ message: 'Customer not found.' });
    }

    const mergedMap = new Map();
    for (const item of items) {
      if (!item.inventory || !mongoose.Types.ObjectId.isValid(item.inventory)) {
        return res.status(400).json({ message: 'Invalid inventory ID in items.' });
      }
      const qty = Number(item.quantity);
      if (!Number.isInteger(qty) || qty < 1) {
        return res
          .status(400)
          .json({ message: 'Item quantity must be a whole number of at least 1.' });
      }
      mergedMap.set(item.inventory, (mergedMap.get(item.inventory) || 0) + qty);
    }

    const preparedItems = [];
    let totalAmount = 0;

    for (const [inventoryId, quantity] of mergedMap.entries()) {
      const product = await Inventory.findById(inventoryId);
      if (!product) {
        return res.status(404).json({ message: `Product not found: ${inventoryId}` });
      }
      if (product.quantity < quantity) {
        return res.status(400).json({
          message: `Insufficient stock for ${product.name}. Available: ${product.quantity}`,
        });
      }

      preparedItems.push({
        inventory: product._id,
        quantity,
        unitPrice: product.sellPrice,
      });

      totalAmount += product.sellPrice * quantity;
    }

    const deducted = [];
    for (const item of preparedItems) {
      const updated = await Inventory.findOneAndUpdate(
        { _id: item.inventory, quantity: { $gte: item.quantity } },
        { $inc: { quantity: -item.quantity } },
        { new: true }
      );

      if (!updated) {
        for (const prev of deducted) {
          await Inventory.findByIdAndUpdate(prev.inventory, {
            $inc: { quantity: prev.quantity },
          });
        }
        return res.status(400).json({
          message: 'Stock changed during checkout. Please try again.',
        });
      }

      deducted.push(item);
    }

    const created = await Invoices.create({
      customer,
      createdBy: req.user._id,
      totalAmount,
      items: preparedItems,
    });

    const invoice = await Invoices.findById(created._id)
      .populate('customer', 'shopName contactName phone address')
      .populate('createdBy', 'username firstName lastName')
      .populate('items.inventory', 'name sku');

    return res.status(201).json(invoice);
  } catch (err) {
    if (err.name === 'ValidationError' || err.name === 'CastError') {
      return res.status(400).json({ message: err.message });
    }
    console.error(err);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

module.exports = router;