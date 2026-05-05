const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  title: String,
  description: String,
  requirement: String,
  jobType: String,
  location: String,
  salary: String,
  experience: String,
  education: String,
  image: String,
  date: String,
  institution: String,
  program: String,
  company: String,
  jobTitle: String,
  authorized: String,
  workCountry: String,
  visaStatus: String,
  citizenship: String,
  dob: String,
});

module.exports = mongoose.model("Post", postSchema);