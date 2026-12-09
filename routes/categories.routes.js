const router = require("express").Router();
const Categories = require("../models/Categories");
const Inventory = require("../models/Inventory");
const verifyToken = require("../middleware/verifyToken");
const requireAdmin = require("../middleware/requireAdmin");
const validateObjectId = require("../middleware/validateObjectId");

// All routes below require a valid token (Admin & Staff)
router.use(verifyToken);

// GET /api/categories — Admin, Staff
router.get("/", async (req, res) => {
  try {
    const categories = await Categories.find().sort({ code: 1 });
    return res.status(200).json(categories);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

// GET /api/categories/:id — Admin, Staff
router.get("/:id", validateObjectId, async (req, res) => {
  try {
    const category = await Categories.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: "Category not found." });
    }
    return res.status(200).json(category);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

// All routes below require Admin role
router.use(requireAdmin);

// POST /api/categories — Admin
router.post("/", async (req, res) => {
  try {
    const { name, description, code } = req.body;

    if (!name || code === undefined) {
      return res.status(400).json({ message: "Name and code are required." });
    }

    const category = await Categories.create({ name, description, code });
    return res.status(201).json(category);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    if (err.code === 11000) {
      return res
        .status(409)
        .json({ message: "Category name or code already exists." });
    }
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

// PUT /api/categories/:id — Admin
router.put("/:id", validateObjectId, async (req, res) => {
  try {
    const { name, description, code } = req.body;

    const updated = await Categories.findByIdAndUpdate(
      req.params.id,
      { name, description, code },
      { new: true, runValidators: true },
    );

    if (!updated) {
      return res.status(404).json({ message: "Category not found." });
    }

    return res.status(200).json(updated);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    if (err.code === 11000) {
      return res
        .status(409)
        .json({ message: "Category name or code already exists." });
    }
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

// DELETE /api/categories/:id — Admin
router.delete("/:id", validateObjectId, async (req, res) => {
  try {
    const inUse = await Inventory.exists({ category: req.params.id });
    if (inUse) {
      return res
        .status(400)
        .json({
          message: "Cannot delete category with linked inventory items.",
        });
    }

    const deleted = await Categories.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Category not found." });
    }

    return res.status(200).json({ message: "Category deleted.", deleted });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

module.exports = router;
