const asyncHandler = require("express-async-handler");
const User = require("../models/User");
const Complaint = require("../models/Complaint");

// @desc    Get all users (role=user)
// @route   GET /api/admin/users
// @access  Private (admin)
const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({ role: "user" }).select("-password");
  res.json({ success: true, count: users.length, data: users });
});

// @desc    Get all agents
// @route   GET /api/admin/agents
// @access  Private (admin)
const getAllAgents = asyncHandler(async (req, res) => {
  const agents = await User.find({ role: "agent" }).select("-password");
  res.json({ success: true, count: agents.length, data: agents });
});

// @desc    Create a new agent account
// @route   POST /api/admin/agents
// @access  Private (admin)
const createAgent = asyncHandler(async (req, res) => {
  const { name, email, password, department, phone } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Please provide name, email and password");
  }

  const exists = await User.findOne({ email });
  if (exists) {
    res.status(400);
    throw new Error("A user with this email already exists");
  }

  const agent = await User.create({
    name,
    email,
    password,
    phone,
    department,
    role: "agent",
  });

  res.status(201).json({
    success: true,
    data: {
      _id: agent._id,
      name: agent.name,
      email: agent.email,
      department: agent.department,
      role: agent.role,
    },
  });
});

// @desc    Activate/deactivate a user or agent account
// @route   PUT /api/admin/users/:id/status
// @access  Private (admin)
const setUserActiveStatus = asyncHandler(async (req, res) => {
  const { isActive } = req.body;

  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  if (user.role === "admin") {
    res.status(400);
    throw new Error("Cannot change status of an admin account");
  }

  user.isActive = !!isActive;
  await user.save();

  res.json({
    success: true,
    message: `Account ${user.isActive ? "activated" : "deactivated"} successfully`,
  });
});

// @desc    Delete a user or agent account
// @route   DELETE /api/admin/users/:id
// @access  Private (admin)
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  if (user.role === "admin") {
    res.status(400);
    throw new Error("Cannot delete an admin account");
  }

  await user.deleteOne();
  res.json({ success: true, message: "Account deleted successfully" });
});

// @desc    Get all complaints (full visibility, with filters)
// @route   GET /api/admin/complaints
// @access  Private (admin)
const getAllComplaints = asyncHandler(async (req, res) => {
  const { status, category, priority, agentId } = req.query;
  let filter = {};

  if (status) filter.status = status;
  if (category) filter.category = category;
  if (priority) filter.priority = priority;
  if (agentId) filter.assignedTo = agentId;

  const complaints = await Complaint.find(filter)
    .populate("createdBy", "name email")
    .populate("assignedTo", "name email department")
    .sort({ createdAt: -1 });

  res.json({ success: true, count: complaints.length, data: complaints });
});

// @desc    Get dashboard summary stats
// @route   GET /api/admin/dashboard
// @access  Private (admin)
const getDashboardStats = asyncHandler(async (req, res) => {
  const [totalUsers, totalAgents, totalComplaints, statusCounts] = await Promise.all([
    User.countDocuments({ role: "user" }),
    User.countDocuments({ role: "agent" }),
    Complaint.countDocuments(),
    Complaint.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]),
  ]);

  const statusBreakdown = statusCounts.reduce((acc, item) => {
    acc[item._id] = item.count;
    return acc;
  }, {});

  res.json({
    success: true,
    data: {
      totalUsers,
      totalAgents,
      totalComplaints,
      statusBreakdown,
    },
  });
});

module.exports = {
  getAllUsers,
  getAllAgents,
  createAgent,
  setUserActiveStatus,
  deleteUser,
  getAllComplaints,
  getDashboardStats,
};
