const express = require("express");
const router = express.Router();
const { getAgents, getUserById } = require("../controllers/userController");
const { protect, authorize } = require("../middleware/auth");

router.use(protect);

router.get("/agents", authorize("admin"), getAgents);
router.get("/:id", authorize("admin"), getUserById);

module.exports = router;
