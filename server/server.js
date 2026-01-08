import express from "express";
import mysql from "mysql2";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8800;

/* ======================
   Middleware
====================== */
app.use(cors());
app.use(express.json());

/* ======================
   MySQL Connection
====================== */
const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "crud"
});

/* ======================
   Routes
====================== */

// Test route
app.get("/", (req, res) => {
  res.json({ message: "API is running 🚀" });
});

// READ all students
app.get("/student", (req, res) => {
  const sql = "SELECT * FROM student";
  db.query(sql, (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
});

// READ single student
app.get("/read/:id", (req, res) => {
  const sql = "SELECT * FROM student WHERE id = ?";
  db.query(sql, [req.params.id], (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data[0]);
  });
});

// CREATE student
app.post("/create", (req, res) => {
  const sql =
    "INSERT INTO student (`name`, `course`, `email`, `phone`) VALUES (?)";
  const values = [
    req.body.name,
    req.body.course,
    req.body.email,
    req.body.phone
  ];

  db.query(sql, [values], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student created successfully" });
  });
});

// UPDATE student
app.put("/update/:id", (req, res) => {
  const sql =
    "UPDATE student SET name=?, course=?, email=?, phone=? WHERE id=?";
  const values = [
    req.body.name,
    req.body.course,
    req.body.email,
    req.body.phone
  ];

  db.query(sql, [...values, req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student updated successfully" });
  });
});

// DELETE student
app.delete("/delete/:id", (req, res) => {
  const sql = "DELETE FROM student WHERE id=?";
  db.query(sql, [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student deleted successfully" });
  });
});

/* ======================
   Server
====================== */
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
