const express = require("express");
const router = express.Router();
const {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaint,
  updateComplaintStatus,
  assignComplaint,
  deleteComplaint,
} = require("../controllers/complaintController");
const { protect, authorize } = require("../middleware/auth");

// All complaint routes require login
router.use(protect);

router.route("/")
  .post(authorize("user"), createComplaint)
  .get(getComplaints); // scoped by role inside controller

router.route("/:id")
  .get(getComplaintById)
  .put(authorize("user"), updateComplaint)
  .delete(deleteComplaint); // ownership/admin check inside controller

router.put("/:id/status", authorize("agent", "admin"), updateComplaintStatus);
router.put("/:id/assign", authorize("admin"), assignComplaint);

module.exports = router;
