// import models
const users = require('../models/userModel');
const jwt = require('jsonwebtoken');
const Candidate = require("../models/candidateModel");
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);


// ================= REGISTER =================
const registerUser = async (req, res) => {
  console.log("inside register function", req.body);

  const { username, email, password } = req.body;

  try {
    const existingUser = await users.findOne({ email });

    if (existingUser) {
      if (existingUser.password === password) {
        const token = jwt.sign(
          { userMail: existingUser.email, userId: existingUser._id },
          process.env.JWT_KEY   // ✅ FIXED
        );

        return res.status(200).json({
          message: "login successful",
          existingUser,
          token
        });
      } else {
        return res.status(400).json({ message: "User already exists" });
      }
    }

    const newUser = new users({ username, email, password });
    await newUser.save();

    res.status(201).json({
      message: "user registered successfully",
      newUser
    });

  } catch (error) {
    res.status(500).json({ message: "internal server error" });
  }
};


// ================= LOGIN =================
const loginUser = async (req, res) => {
  console.log("inside login function", req.body);

  const { email, password } = req.body;

  try {
    const existingUser = await users.findOne({ email });

    if (!existingUser) {
      return res.status(400).json({ message: "email not found" });
    }

    if (existingUser.password !== password) {
      return res.status(400).json({ message: "password is incorrect" });
    }

    const token = jwt.sign(
  {
    userMail: existingUser.email,
    userId: existingUser._id,
    role: existingUser.role   // ✅ ADD THIS
  },
  process.env.JWT_KEY
);

    res.status(200).json({
      message: "login successful",
      existingUser,
      token
    });

  } catch (error) {
    res.status(500).json({ message: "internal server error" });
  }
};


// ================= GOOGLE LOGIN =================
const googleLoginUser = async (req, res) => {
  console.log("inside google login", req.body);

  const { email, password, username, profile } = req.body;

  try {
    const existingUser = await users.findOne({ email });

    if (existingUser) {
      return res.status(200).json({
        message: "login successful",
        existingUser
      });
    }

    const newUser = new users({ username, email, password, profile });
    await newUser.save();

    res.status(201).json({
      message: "user saved successfully",
      newUser
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Google login failed" });
  }
};


// ================= GET CANDIDATES =================
const getCandidates = async (req, res) => {
  try {
    const candidates = await Candidate.find();
    res.status(200).json(candidates);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//create candidate
const createCandidate = async (req, res) => {
  try {

    const newCandidate = new Candidate({
      ...req.body,

      resume: req.file ? req.file.path : "",

      resumeName: req.file ? req.file.originalname : "",

      appliedDate: new Date().toISOString().split("T")[0],
    });

    await newCandidate.save();

    res.status(201).json({
      message: "Candidate created successfully",
      newCandidate
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};
// UPDATE STATUS
const updateCandidateStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await Candidate.findByIdAndUpdate(
      id,
      req.body,   // ✅ VERY IMPORTANT
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json(err);
  }
};

// DELETE (SOFT DELETE)
const deleteCandidate = async (req, res) => {
  try {
    const { id } = req.params;

    await Candidate.findByIdAndUpdate(id, {
      status: "Deleted"
    });

    res.status(200).json({ message: "Marked as deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//graph
const getStats = async (req, res) => {
  try {
    const candidates = await Candidate.find();

    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

    const stats = months.map((month, index) => {
      const monthNum = index;

      const filtered = candidates.filter(c => {
        if (!c.appliedDate) return false;

        const d = new Date(c.appliedDate);
        return d.getMonth() === monthNum;
      });

      return {
        month,
        applied: filtered.length,
        scheduled: filtered.filter(c => c.interviewDate).length,
        selected: filtered.filter(c => c.status === "Selected").length,
        rejected: filtered.filter(c => c.status === "Rejected").length,
      };
    });

    res.json(stats);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
//make payment
const makePayment = async (req, res) => {
  console.log("inside payment");
  const {id} = req.params
  const {Details}= req.body
  
  try {
    const { id } = req.params;

    await Candidate.findByIdAndUpdate(id, {
      status: "Deleted"
    });

    res.status(200).json({ message: "Marked as deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



// ================= EXPORT =================
module.exports = {
  registerUser,
  loginUser,
  googleLoginUser,
  getCandidates,
  createCandidate,
  updateCandidateStatus,
  deleteCandidate,
  getStats
};