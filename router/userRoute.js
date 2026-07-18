//1 import express
const express = require('express');
const userController = require('../controllers/userController');
//2 route define
const userRouter = express.Router();


const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

const {
  getCandidates,
  createCandidate,
  updateCandidateStatus,
  deleteCandidate
} = require("../controllers/userController");


const { getStats } = require("../controllers/userController");

userRouter.get("/stats", getStats);
//register
userRouter.post('/register', userController.registerUser);

//login
userRouter.post('/login', userController.loginUser);

//google login
userRouter.post('/google-login', userController.googleLoginUser);

//get Candidate
userRouter.get("/candidates", getCandidates);
userRouter.post(
  "/candidates",
  upload.single("resume"),
  createCandidate
);
userRouter.put("/candidates/:id", updateCandidateStatus);
userRouter.delete("/candidates/:id", deleteCandidate);

//3 export router
module.exports = userRouter;
