const express = require("express");
const router = express.Router();
const blog = require("../controllers/blogController");

router.get("/", blog.getPosts);
router.post("/", blog.createPost);
router.put("/:id", blog.updatePost);
router.delete("/:id", blog.deletePost);

module.exports = router;
