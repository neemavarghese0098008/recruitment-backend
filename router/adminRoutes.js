const express = require("express");
const router = express.Router();

const User = require("../models/userModel");
const Candidate = require("../models/candidateModel");
const { verifyToken, isAdmin } = require("../middleware/auth");

// GET USERS
router.get("/users", verifyToken, isAdmin, async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// UPDATE STATUS
router.put("/users/:id", verifyToken, isAdmin, async (req, res) => {
  const updated = await User.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(updated);
});

// DELETE USER
router.delete("/users/:id", verifyToken, isAdmin, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json("User deleted");
});

// STATS
router.get("/stats", verifyToken, isAdmin, async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalCandidates = await Candidate.countDocuments();
  const selected = await Candidate.countDocuments({ status: "Selected" });

  res.json({
    totalUsers,
    totalCandidates,
    selected
  });
});

module.exports = router;