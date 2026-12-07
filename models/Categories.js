const mongoose = require("mongoose");

const categoriesSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: true,
    },
    description: {
      type: String,
      trim: true,
    },
    code: {
      type: Number,
      required: true,
      unique: true,
    },
  },
  { timestamps: true },
);

const Categories = mongoose.model("Categories", categoriesSchema);

module.exports = Categories;
