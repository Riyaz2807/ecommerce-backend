const Product = require("../models/Product");

// CREATE
exports.createProduct = async (req, res) => {
  try {
    const data = await Product.create(req.body);

    res.json({ success: true, message: "Created", data });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// GET
exports.getProducts = async (req, res) => {
  try {
    const data = await Product.find()
      .populate("category_id")
      .populate("subcategory_id");

    res.json({ success: true, data });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// UPDATE
exports.updateProduct = async (req, res) => {
  try {
    const data = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({ success: true, message: "Updated", data });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// DELETE
exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: "Deleted" });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};