const express = require("express");
const router = express.Router();

const {
  createSubcategory,
  getSubcategories,
  updateSubcategory,
  deleteSubcategory
} = require("../controllers/subcategoryController");

router.post("/create", createSubcategory);
router.get("/", getSubcategories);
router.put("/update/:id", updateSubcategory);
router.delete("/delete/:id", deleteSubcategory);

module.exports = router;