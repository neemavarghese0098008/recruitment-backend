const express = require("express");
const router = express.Router();

const {
  createPost,
  getPosts,
  deletePost
} = require("../controllers/postController");

// CREATE POST
router.post("/posts", createPost);

// GET ALL POSTS
router.get("/posts", getPosts);

// DELETE POST
router.delete("/posts/:id", deletePost);

module.exports = router;
