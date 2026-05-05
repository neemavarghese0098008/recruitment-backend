const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },

  password: {
    type: String,
    required: true
  },

  profile: {
    firstName: String,
    lastName: String,
    picture: String
  },

  bio: {
    type: String,
    default: "recruitment User"
  },

  // ✅ UPDATED ROLE SYSTEM
  role: {
    type: String,
    enum: ["admin", "hr", "candidate"],  //  restrict values
    default: "candidate"
  },

  // ✅ ADD STATUS (VERY IMPORTANT)
  status: {
    type: String,
    enum: ["active", "blocked"],
    default: "active"
  }
})

module.exports = mongoose.model("User", userSchema)