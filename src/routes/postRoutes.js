const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");

const {
  createBlog,
  getBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
  likeBlog
} = require("../controller/blogController");

router.post("/", protect, createBlog);

router.get("/", getBlogs);
router.get("/:id", getBlogById);

router.put("/:id", protect, updateBlog);

router.delete("/:id", protect, deleteBlog);

router.post("/:id/like", protect, likeBlog);

module.exports = router;