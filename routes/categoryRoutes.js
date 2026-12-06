
const express = require("express");
const router = express.Router();

const categories = require("../data/category");

// GET ALL CATEGORIES
router.get("/", (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      message: "Categories fetched successfully",
      totalCategories: categories.length,
      data: categories,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});

module.exports = router;
