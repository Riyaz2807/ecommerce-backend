const Category = require("../models/Category");

// CREATE
exports.createCategory = async (req, res) => {
  try {
    const { name } = req.body;

    const exists = await Category.findOne({ name });
    if (exists) {
      return res.json({
        success: false,
        message: "Category already exists",
        data: null
      });
    }

    const category = await Category.create({ name });

    res.json({
      success: true,
      message: "Category created successfully",
      data: category
    });

  } catch (error) {
    res.json({
      success: false,
      message: error.message,
      data: null
    });
  }
};

// GET ALL
exports.getCategories = async (req, res) => {
  try {
    const data = await Category.find();

    res.json({
      success: true,
      message: "Categories fetched successfully",
      data: data
    });

  } catch (error) {
    res.json({
      success: false,
      message: error.message,
      data: null
    });
  }
};

// UPDATE
exports.updateCategory = async (req, res) => {
  try {
    const data = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      success: true,
      message: "Category updated successfully",
      data: data
    });

  } catch (error) {
    res.json({
      success: false,
      message: error.message,
      data: null
    });
  }
};

// DELETE
exports.deleteCategory = async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Category deleted successfully",
      data: null
    });

  } catch (error) {
    res.json({
      success: false,
      message: error.message,
      data: null
    });
  }
};