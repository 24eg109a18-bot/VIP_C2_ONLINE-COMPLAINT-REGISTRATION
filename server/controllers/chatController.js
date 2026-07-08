const asyncHandler = require("express-async-handler");
const Message = require("../models/Message");
const Complaint = require("../models/Complaint");

// Helper: verify the requesting user is allowed to access this complaint's chat
const canAccessComplaintChat = (complaint, user) => {
  if (user.role === "admin") return true;
  if (user.role === "user" && complaint.createdBy.toString() === user._id.toString())
    return true;
  if (
    user.role === "agent" &&
    complaint.assignedTo &&
    complaint.assignedTo.toString() === user._id.toString()
  )
    return true;
  return false;
};

// @desc    Get all chat messages for a complaint
// @route   GET /api/chat/:complaintId
// @access  Private (owner, assigned agent, or admin)
const getMessages = asyncHandler(async (req, res) => {
  const complaint = await Complaint.findById(req.params.complaintId);
  if (!complaint) {
    res.status(404);
    throw new Error("Complaint not found");
  }

  if (!canAccessComplaintChat(complaint, req.user)) {
    res.status(403);
    throw new Error("Not authorized to view this chat");
  }

  const messages = await Message.find({ complaint: req.params.complaintId })
    .populate("sender", "name role")
    .sort({ createdAt: 1 });

  res.json({ success: true, count: messages.length, data: messages });
});

// @desc    Send a chat message on a complaint
// @route   POST /api/chat/:complaintId
// @access  Private (owner, assigned agent, or admin)
const sendMessage = asyncHandler(async (req, res) => {
  const { text } = req.body;

  if (!text || !text.trim()) {
    res.status(400);
    throw new Error("Message text cannot be empty");
  }

  const complaint = await Complaint.findById(req.params.complaintId);
  if (!complaint) {
    res.status(404);
    throw new Error("Complaint not found");
  }

  if (!canAccessComplaintChat(complaint, req.user)) {
    res.status(403);
    throw new Error("Not authorized to send messages on this complaint");
  }

  const message = await Message.create({
    complaint: req.params.complaintId,
    sender: req.user._id,
    text,
    readBy: [req.user._id],
  });

  const populated = await message.populate("sender", "name role");

  res.status(201).json({ success: true, data: populated });
});

// @desc    Mark all messages in a complaint's chat as read by current user
// @route   PUT /api/chat/:complaintId/read
// @access  Private
const markAsRead = asyncHandler(async (req, res) => {
  const complaint = await Complaint.findById(req.params.complaintId);
  if (!complaint) {
    res.status(404);
    throw new Error("Complaint not found");
  }

  if (!canAccessComplaintChat(complaint, req.user)) {
    res.status(403);
    throw new Error("Not authorized for this chat");
  }

  await Message.updateMany(
    { complaint: req.params.complaintId, readBy: { $ne: req.user._id } },
    { $push: { readBy: req.user._id } }
  );

  res.json({ success: true, message: "Messages marked as read" });
});

module.exports = { getMessages, sendMessage, markAsRead };
