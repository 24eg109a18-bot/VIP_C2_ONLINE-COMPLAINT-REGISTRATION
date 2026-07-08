const express = require("express");
const router = express.Router();
const { getMessages, sendMessage, markAsRead } = require("../controllers/chatController");
const { protect } = require("../middleware/auth");

router.use(protect);

router.route("/:complaintId")
  .get(getMessages)
  .post(sendMessage);

router.put("/:complaintId/read", markAsRead);

module.exports = router;
