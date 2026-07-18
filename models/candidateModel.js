const mongoose = require("mongoose");

const candidateSchema = new mongoose.Schema({
  firstName: String,
  middleName: String,
  lastName: String,
  address1: String,
  address2: String,
  city: String,
  zip: String,
  email: String,
  phone: String,

  
  institution: String,
  program: String,
  company: String,
  jobTitle: String,
  comments: String,
  authorized: String,
  workCountry: String,
  visaStatus: String,
  sponsorship: String,
  citizenship: String,
  dob: String,
  govt: String,

  // resume
  resume: {
  type: String
},

resumeName: {
  type: String
},

  status: {
    type: String,
    default: "New"
  },

  appliedDate: {
    type: String,
    default: () => new Date().toLocaleDateString()
  },

  month: String,

  interviewDate: String,
  interviewTime: String,
  interviewPlace: String
});

module.exports = mongoose.model("Candidate", candidateSchema);