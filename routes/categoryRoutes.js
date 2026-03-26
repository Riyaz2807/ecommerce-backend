const express = require("express");
const router = express.Router();

const {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory
} = require("../controllers/categoryController");

const authMiddleware = require("../middleware/authMiddleware");

// create
router.post("/create", authMiddleware, createCategory);

// get all
router.get("/", getCategories);

// update
router.put("/:id", authMiddleware, updateCategory);

// delete
router.delete("/:id", authMiddleware, deleteCategory);

module.exports = router;