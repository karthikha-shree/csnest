const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const router = express.Router();

// ✅ Get admin credentials from environment variables
const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH;

// ✅ Admin Login Route
router.post("/auth/login", async (req, res) => {
  const { email, password } = req.body;

  if (email !== ADMIN_EMAIL) {
    return res.status(401).json({ message: "❌ Invalid Email" });
  }

  // ✅ Correct Password Comparison
  const isMatch = bcrypt.compareSync(password, ADMIN_PASSWORD_HASH);
  if (!isMatch) {
    return res.status(401).json({ message: "❌ Invalid Password" });
  }

  // ✅ Generate Token with JWT_SECRET from `.env`
  const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: "2h" });

  res.json({ message: "✅ Login Successful", token });
});

module.exports = router;
