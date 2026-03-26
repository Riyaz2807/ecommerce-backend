const Subcategory = require("../models/Subcategory");

// CREATE
exports.createSubcategory = async (req, res) => {
  try {
    const { name, category } = req.body;

    const sub = await Subcategory.create({ name, category });

    res.json({
      success: true,
      message: "Subcategory created successfully",
      data: sub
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
exports.getSubcategories = async (req, res) => {
  try {
    const data = await Subcategory.find().populate("category");

    res.json({
      success: true,
      message: "Subcategories fetched successfully",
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
exports.updateSubcategory = async (req, res) => {
  try {
    const data = await Subcategory.findByIdAndUpdate(
      req.params.id,
      req.body,
      { returnDocument: "after" }
    );

    res.json({
      success: true,
      message: "Subcategory updated successfully",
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
exports.deleteSubcategory = async (req, res) => {
  try {
    await Subcategory.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Subcategory deleted successfully",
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