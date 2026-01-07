const express = require("express");
const connectDB = require("./config/db");
const Post = require("./models/post");
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Connect MongoDB
connectDB();

// GET all posts
app.get("/getPosts", async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
});

// ADD a post
app.post("/addPosts", async (req, res) => {
  const post = new Post({
    title: req.body.title,
    content: req.body.content,
  });

  await post.save();
  res.json({ message: "Post added successfully" });
});

// DELETE a post
app.delete("/delPosts", async (req, res) => {
  const { id } = req.body;

  await Post.findByIdAndDelete(id);
  res.json({ message: "Post deleted successfully" });
});

// UPDATE a post
app.patch("/post/:id", async (req, res) => {
  const { id } = req.params;

  await Post.findByIdAndUpdate(id, req.body);
  res.json({ message: "Post updated successfully" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
