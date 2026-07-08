const asyncHandler = require("express-async-handler");
const User = require("../models/User");

// @desc    Get list of agents (e.g. so a user/admin can see who handles complaints)
// @route   GET /api/users/agents
// @access  Private (admin)
const getAgents = asyncHandler(async (req, res) => {
  const agents = await User.find({ role: "agent" }).select("-password");
  res.json({ success: true, count: agents.length, data: agents });
});

// @desc    Get a single user's public profile by ID
// @route   GET /api/users/:id
// @access  Private (admin)
const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  res.json({ success: true, data: user });
});

module.exports = { getAgents, getUserById };
