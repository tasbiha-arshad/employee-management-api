const express = require("express");
const validateEmployee = require("../middleware/validateEmployee");
const router = express.Router();

const {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} = require("../controllers/employeeController");

router.post("/employees", validateEmployee, createEmployee);
router.get("/employees", getEmployees);
router.get("/employees/:id", getEmployeeById);
router.put("/employees/:id",validateEmployee, updateEmployee);
router.delete("/employees/:id", deleteEmployee);

module.exports = router;