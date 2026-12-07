const mongoose = require('mongoose');

const categoriesSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: true,
      unique: true,
    },
    description: {
      type: String,
      trim: true,
    },
    code: {
      type: Number,
      required: true,
      unique: true,
      min: 1,
    },
  },
  { timestamps: true }
);

const Categories = mongoose.model('Categories', categoriesSchema);
module.exports = Categories;