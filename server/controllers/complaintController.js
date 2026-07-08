const asyncHandler = require("express-async-handler");
const Complaint = require("../models/Complaint");
const User = require("../models/User");

// @desc    Create a new complaint
// @route   POST /api/complaints
// @access  Private (user)
const createComplaint = asyncHandler(async (req, res) => {
  const { title, description, category, priority, attachments } = req.body;

  if (!title || !description) {
    res.status(400);
    throw new Error("Title and description are required");
  }

  const complaint = await Complaint.create({
    title,
    description,
    category,
    priority,
    attachments,
    createdBy: req.user._id,
    statusHistory: [
      {
        status: "pending",
        changedBy: req.user._id,
        note: "Complaint submitted",
      },
    ],
  });

  res.status(201).json({ success: true, data: complaint });
});

// @desc    Get complaints (scoped by role: user sees own, agent sees assigned, admin sees all)
// @route   GET /api/complaints
// @access  Private
const getComplaints = asyncHandler(async (req, res) => {
  const { status, category, priority } = req.query;
  let filter = {};

  if (req.user.role === "user") {
    filter.createdBy = req.user._id;
  } else if (req.user.role === "agent") {
    filter.assignedTo = req.user._id;
  }
  // admin: no restriction, sees all

  if (status) filter.status = status;
  if (category) filter.category = category;
  if (priority) filter.priority = priority;

  const complaints = await Complaint.find(filter)
    .populate("createdBy", "name email")
    .populate("assignedTo", "name email department")
    .sort({ createdAt: -1 });

  res.json({ success: true, count: complaints.length, data: complaints });
});

// @desc    Get single complaint by ID
// @route   GET /api/complaints/:id
// @access  Private
const getComplaintById = asyncHandler(async (req, res) => {
  const complaint = await Complaint.findById(req.params.id)
    .populate("createdBy", "name email")
    .populate("assignedTo", "name email department");

  if (!complaint) {
    res.status(404);
    throw new Error("Complaint not found");
  }

  // Ownership check: users can only view their own complaints,
  // agents only complaints assigned to them, admins can view all.
  const isOwner = complaint.createdBy._id.toString() === req.user._id.toString();
  const isAssignedAgent =
    complaint.assignedTo &&
    complaint.assignedTo._id.toString() === req.user._id.toString();

  if (req.user.role === "user" && !isOwner) {
    res.status(403);
    throw new Error("Not authorized to view this complaint");
  }
  if (req.user.role === "agent" && !isAssignedAgent) {
    res.status(403);
    throw new Error("Not authorized to view this complaint");
  }

  res.json({ success: true, data: complaint });
});

// @desc    Update complaint (title/description/category/priority) - owner only, while pending
// @route   PUT /api/complaints/:id
// @access  Private (user - owner)
const updateComplaint = asyncHandler(async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);

  if (!complaint) {
    res.status(404);
    throw new Error("Complaint not found");
  }

  if (complaint.createdBy.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized to edit this complaint");
  }

  if (complaint.status !== "pending") {
    res.status(400);
    throw new Error("Cannot edit a complaint once it has been assigned or processed");
  }

  const { title, description, category, priority } = req.body;
  complaint.title = title || complaint.title;
  complaint.description = description || complaint.description;
  complaint.category = category || complaint.category;
  complaint.priority = priority || complaint.priority;

  const updated = await complaint.save();
  res.json({ success: true, data: updated });
});

// @desc    Update complaint status (agent handling it, or admin)
// @route   PUT /api/complaints/:id/status
// @access  Private (agent/admin)
const updateComplaintStatus = asyncHandler(async (req, res) => {
  const { status, note } = req.body;
  const validStatuses = ["pending", "assigned", "in-progress", "resolved", "rejected"];

  if (!status || !validStatuses.includes(status)) {
    res.status(400);
    throw new Error(`Status must be one of: ${validStatuses.join(", ")}`);
  }

  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) {
    res.status(404);
    throw new Error("Complaint not found");
  }

  const isAssignedAgent =
    complaint.assignedTo && complaint.assignedTo.toString() === req.user._id.toString();

  if (req.user.role === "agent" && !isAssignedAgent) {
    res.status(403);
    throw new Error("Only the assigned agent can update this complaint's status");
  }

  complaint.status = status;
  if (status === "resolved" || status === "rejected") {
    complaint.resolutionNote = note || complaint.resolutionNote;
  }
  complaint.statusHistory.push({
    status,
    changedBy: req.user._id,
    note: note || "",
  });

  const updated = await complaint.save();
  res.json({ success: true, data: updated });
});

// @desc    Assign complaint to an agent
// @route   PUT /api/complaints/:id/assign
// @access  Private (admin)
const assignComplaint = asyncHandler(async (req, res) => {
  const { agentId } = req.body;

  if (!agentId) {
    res.status(400);
    throw new Error("agentId is required");
  }

  const agent = await User.findOne({ _id: agentId, role: "agent" });
  if (!agent) {
    res.status(404);
    throw new Error("Agent not found");
  }

  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) {
    res.status(404);
    throw new Error("Complaint not found");
  }

  complaint.assignedTo = agent._id;
  complaint.status = "assigned";
  complaint.statusHistory.push({
    status: "assigned",
    changedBy: req.user._id,
    note: `Assigned to agent ${agent.name}`,
  });

  const updated = await complaint.save();
  res.json({ success: true, data: updated });
});

// @desc    Delete a complaint
// @route   DELETE /api/complaints/:id
// @access  Private (owner while pending, or admin anytime)
const deleteComplaint = asyncHandler(async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);

  if (!complaint) {
    res.status(404);
    throw new Error("Complaint not found");
  }

  const isOwner = complaint.createdBy.toString() === req.user._id.toString();

  if (req.user.role === "admin") {
    // allowed
  } else if (isOwner && complaint.status === "pending") {
    // allowed
  } else {
    res.status(403);
    throw new Error("Not authorized to delete this complaint");
  }

  await complaint.deleteOne();
  res.json({ success: true, message: "Complaint deleted successfully" });
});

module.exports = {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaint,
  updateComplaintStatus,
  assignComplaint,
  deleteComplaint,
};
