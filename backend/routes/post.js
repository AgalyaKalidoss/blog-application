const router = require("express").Router();
const Post = require("../models/Post");

// Create
router.post("/", async (req, res) => {
  const post = await Post.create(req.body);
  res.json(post);
});

// Get All with Search + Pagination
router.get("/", async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 5;
  const search = req.query.search || "";

  const query = {
    title: { $regex: search, $options: "i" }
  };

  const posts = await Post.find(query)
    .skip((page - 1) * limit)
    .limit(limit)
    .sort({ createdAt: -1 });

  const total = await Post.countDocuments(query);

  res.json({ posts, total });
});

// Delete
router.delete("/:id", async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.json("Deleted");
});

module.exports = router;