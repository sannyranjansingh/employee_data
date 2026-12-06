
const express = require("express");

const router = express.Router();

const products = require("../data/product");

// GET ALL PRODUCTS
router.get("/", (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      message: "Products fetched successfully",
      totalProducts: products.length,
      data: products,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});

module.exports = router;
