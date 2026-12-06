
const express = require("express");

const router = express.Router();

const employees = require("../data/employees");

// GET ALL EMPLOYEES
router.get("/", (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      message: "Employees fetched successfully",
      totalEmployees: employees.length,
      data: employees,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});

module.exports = router;
