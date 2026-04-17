const express = require("express");
const app = express();

app.use(express.json());

const posts = [];

app.post("/posts", (req, res) => {
  // receive a JSON payload like {"title": "...", "content": "..."}
  const post = {
    title: req.body["title"],
    content: req.body["content"]
  };

  console.log(`Adding this new post ${JSON.stringify(post)}`);
  posts.push(post);
  console.log(`Posts: ${JSON.stringify(posts)}`);

  res.status(201);
  res.end();
});


app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
// GET all posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// GET one post by index
app.get("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);

  if (id < 0 || id >= posts.length) {
    res.status(404);
    return res.send("Post not found");
  }

  res.json(posts[id]);
});


// PUT update post
app.put("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);

  if (id < 0 || id >= posts.length) {
    res.status(404);
    return res.send("Post not found");
  }

  posts[id] = {
    title: req.body["title"],
    content: req.body["content"]
  };

  console.log(`Updated post ${id}`);
  console.log(`Posts: ${JSON.stringify(posts)}`);

  res.send("Post updated");
});

// DELETE post
app.delete("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);

  if (id < 0 || id >= posts.length) {
    res.status(404);
    return res.send("Post not found");
  }

  posts.splice(id, 1);

  console.log(`Deleted post ${id}`);
  console.log(`Posts: ${JSON.stringify(posts)}`);

  res.send("Post deleted");
});
