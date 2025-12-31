import express from "express";
import bcrypt from "bcryptjs";
import  db  from "../db.js";

const router = express.Router();

/* =====================
   SIGNUP
===================== */
router.post("/signup", (req, res) => {
  const { name, email, password } = req.body;

  console.log("SIGNUP BODY:", req.body);

  if (!name || !email || !password) {
    return res.status(400).json("All fields are required");
  }

  const checkQuery = "SELECT * FROM users WHERE email = ?";
  db.query(checkQuery, [email], (err, data) => {
    if (err) return res.status(500).json(err);
    if (data.length > 0) {
      return res.status(409).json("User already exists");
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    const insertQuery =
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

    db.query(insertQuery, [name, email, hashedPassword], (err) => {
      if (err) return res.status(500).json(err);
      return res.json("Signup successful");
    });
  });
});

/* =====================
   LOGIN
===================== */
router.post("/login", (req, res) => {
   console.log("LOGIN BODY:", req.body);
  const { email, password } = req.body;

  

  if (!email || !password) {
    return res.status(400).json("Email and password required");
  }

  const q = "SELECT * FROM users WHERE email = ?";
  db.query(q, [email], (err, data) => {
    if (err) return res.status(500).json(err);

    if (data.length === 0) {
      return res.status(404).json("No account found for this email");
    }

    const user = data[0];
    const isMatch = bcrypt.compareSync(password, user.password);

    if (!isMatch) {
      return res.status(400).json("Invalid password");
    }

    const { password: _, ...userData } = user;
    return res.json(userData);
  });
});

export default router;
