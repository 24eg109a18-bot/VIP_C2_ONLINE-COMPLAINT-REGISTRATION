const express = require("express");
const router = express.Router();
const {
  getAllUsers,
  getAllAgents,
  createAgent,
  setUserActiveStatus,
  deleteUser,
  getAllComplaints,
  getDashboardStats,
} = require("../controllers/adminController");
const { protect, authorize } = require("../middleware/auth");

// All admin routes require login + admin role
router.use(protect, authorize("admin"));

router.get("/dashboard", getDashboardStats);

router.get("/users", getAllUsers);
router.get("/agents", getAllAgents);
router.post("/agents", createAgent);

router.put("/users/:id/status", setUserActiveStatus);
router.delete("/users/:id", deleteUser);

router.get("/complaints", getAllComplaints);

module.exports = router;
