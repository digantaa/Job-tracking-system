import express from "express";
import bcrypt from "bcryptjs";
import Recruiter from "../models/Recruiter.js";

const router = express.Router();

// Register recruiter
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await Recruiter.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const recruiter = new Recruiter({ name, email, password: hashedPassword });

    await recruiter.save();
    res.status(201).json({ message: "Recruiter registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error registering recruiter" });
  }
});

// Login recruiter
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const recruiter = await Recruiter.findOne({ email });
    if (!recruiter) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, recruiter.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // Save session
    req.session.recruiterId = recruiter._id;
    req.session.recruiterName = recruiter.name;

    res.json({ message: "Login successful", recruiter: { id: recruiter._id, name: recruiter.name, email: recruiter.email } });
  } catch (error) {
    res.status(500).json({ message: "Error logging in" });
  }
});

// Logout recruiter
router.post("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ message: "Error logging out" });
    res.json({ message: "Logged out successfully" });
  });
});

// Check session (optional)
router.get("/me", (req, res) => {
  if (!req.session.recruiterId) return res.status(401).json({ message: "Not logged in" });
  res.json({ id: req.session.recruiterId, name: req.session.recruiterName });
});

export default router;
