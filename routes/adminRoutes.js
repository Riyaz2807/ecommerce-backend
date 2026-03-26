const express = require("express");
const router = express.Router();

const controller = require("../controllers/adminController");
const protect = require("../middleware/authMiddleware");

// routes
router.post("/create", controller.createAdmin);
router.post("/login", controller.loginAdmin);

// ✅ IMPORTANT (this was causing your error)
router.get("/profile", protect, (req, res) => {
  res.json({
    message: "You are logged in",
    admin: req.admin
  });
});

module.exports = router;