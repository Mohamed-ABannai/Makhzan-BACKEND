const router = require('express').Router();
const Inventory = require('../models/Inventory');
const Categories = require('../models/Categories');
const Suppliers = require('../models/Suppliers');
const Invoices = require('../models/Invoices');
const verifyToken = require('../middleware/verifyToken');
const requireAdmin = require('../middleware/requireAdmin');
const validateObjectId = require('../middleware/validateObjectId');
const upload = require('../middleware/upload');

async function generateSKU(categoryCode) {
  let sku;
  let exists = true;

  while (exists) {
    const randomNum = Math.floor(1000 + Math.random() * 9000); 
    sku = `${categoryCode}-${randomNum}`;
    exists = await Inventory.exists({ sku });
  }

  return sku;
}

router.get('/:id/image', validateObjectId, async (req, res) => {
  try {
    const item = await Inventory.findById(req.params.id).select('image');
    if (!item || !item.image || !item.image.data) {
      return res.status(404).json({ message: 'Image not found.' });
    }

    res.set('Content-Type', item.image.contentType);
    return res.send(item.image.data);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.use(verifyToken);

router.get('/', async (req, res) => {
  try {
    const selectFields =
      req.user.role === 'admin' ? '-image.data' : '-image.data -costPrice';

    const items = await Inventory.find()
      .select(selectFields)
      .populate('category', 'name code')
      .populate('supplier', 'name phone email')
      .sort({ createdAt: -1 });

    return res.status(200).json(items);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.get('/:id', validateObjectId, async (req, res) => {
  try {
    const selectFields =
      req.user.role === 'admin' ? '-image.data' : '-image.data -costPrice';

    const item = await Inventory.findById(req.params.id)
      .select(selectFields)
      .populate('category', 'name code')
      .populate('supplier', 'name phone email');

    if (!item) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    return res.status(200).json(item);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.use(requireAdmin);

router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { name, costPrice, sellPrice, quantity, supplier, category, minStock } =
      req.body;

    if (
      !name ||
      costPrice === undefined ||
      sellPrice === undefined ||
      !supplier ||
      !category
    ) {
      return res.status(400).json({
        message: 'Name, costPrice, sellPrice, supplier, and category are required.',
      });
    }

    const foundCategory = await Categories.findById(category);
    if (!foundCategory) {
      return res.status(404).json({ message: 'Category not found.' });
    }

    const foundSupplier = await Suppliers.findById(supplier);
    if (!foundSupplier) {
      return res.status(404).json({ message: 'Supplier not found.' });
    }

    const sku = await generateSKU(foundCategory.code);

    const newItemData = {
      name,
      sku,
      costPrice,
      sellPrice,
      quantity,
      supplier,
      category,
      minStock,
    };

    if (req.file) {
      newItemData.image = {
        data: req.file.buffer,
        contentType: req.file.mimetype,
      };
    }

    const created = await Inventory.create(newItemData);
    const item = await Inventory.findById(created._id)
      .select('-image.data')
      .populate('category', 'name code')
      .populate('supplier', 'name phone email');

    return res.status(201).json(item);
  } catch (err) {
    if (err.name === 'ValidationError' || err.name === 'CastError') {
      return res.status(400).json({ message: err.message });
    }
    if (err.code === 11000) {
      return res.status(409).json({ message: 'SKU already exists.' });
    }
    console.error(err);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.put('/:id', validateObjectId, upload.single('image'), async (req, res) => {
  try {
    const { name, costPrice, sellPrice, quantity, supplier, category, minStock } =
      req.body;

    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (costPrice !== undefined) updateData.costPrice = costPrice;
    if (sellPrice !== undefined) updateData.sellPrice = sellPrice;
    if (quantity !== undefined) updateData.quantity = quantity;
    if (minStock !== undefined) updateData.minStock = minStock;

    if (category !== undefined) {
      const foundCategory = await Categories.findById(category);
      if (!foundCategory) {
        return res.status(404).json({ message: 'Category not found.' });
      }
      updateData.category = category;
    }

    if (supplier !== undefined) {
      const foundSupplier = await Suppliers.findById(supplier);
      if (!foundSupplier) {
        return res.status(404).json({ message: 'Supplier not found.' });
      }
      updateData.supplier = supplier;
    }

    if (req.file) {
      updateData.image = {
        data: req.file.buffer,
        contentType: req.file.mimetype,
      };
    }

    const updated = await Inventory.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    )
      .select('-image.data')
      .populate('category', 'name code')
      .populate('supplier', 'name phone email');

    if (!updated) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    return res.status(200).json(updated);
  } catch (err) {
    if (err.name === 'ValidationError' || err.name === 'CastError') {
      return res.status(400).json({ message: err.message });
    }
    console.error(err);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.delete('/:id', validateObjectId, async (req, res) => {
  try {
    const inUse = await Invoices.exists({ 'items.inventory': req.params.id });
    if (inUse) {
      return res
        .status(400)
        .json({ message: 'Cannot delete product linked to existing invoices.' });
    }

    const deleted = await Inventory.findByIdAndDelete(req.params.id).select(
      '-image.data'
    );
    if (!deleted) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    return res.status(200).json({ message: 'Product deleted.', deleted });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

module.exports = router;