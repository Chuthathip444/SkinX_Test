const db = require('../Config/db');

const getAllPosts = (req, res) => {
    const sql = "SELECT * FROM posts ORDER BY posted_at DESC";
    db.query(sql, (err, results) => {
        if (err) {
            console.error("Query error:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.json(results);
    });
};

const getPostById = (req, res) => {
  const postId = req.params.id; // ดึง id จาก URL param
  const sql = "SELECT * FROM posts WHERE id = ?";
  db.query(sql, [postId], (err, results) => {
    if (err) {
      console.error("Query error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: "Post not found" });
    }
    res.json(results[0]); 
  });
};


const createPost = (req, res) => {
  const { title, content, postedAt, postedBy, tags } = req.body;

  if (!title || !content || !postedAt || !postedBy) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const sql = `INSERT INTO posts (title, content, posted_at, posted_by, tags) VALUES (?, ?, ?, ?, ?)`;

  const values = [
    title,
    content,
    postedAt,
    postedBy,
    JSON.stringify(tags) 
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error("Insert error:", err);
      return res.status(500).json({ error: "Database insert error" });
    }
    res.status(201).json({ message: "Post created successfully", postId: result.insertId });
  });
};

module.exports = {
    getAllPosts,
    getPostById,
    createPost
};
