import User from "../models/User.js";
import jwt from "jsonwebtoken";
import express from "express";
import { protect } from "../middleware/auth.js";

const router = express.Router();

/* ===================== REGISTER ===================== */
router.post("/register", async (req, res) => {
  const { fname, lname, email, phone, password } = req.body;

  try {
    // 1. validate fields
    if (!fname || !lname || !email || !phone || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // 2. check if user exists
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // 3. create user
    const user = await User.create({
      fname,
      lname,
      email,
      phone,
      password,
    });

    // 4. generate token
    const token = generateToken(user._id);

    // 5. send response
    res.status(201).json({
      id: user._id,
      fname: user.fname,
      lname: user.lname,
      email: user.email,
      phone: user.phone,
      token,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

/* ===================== LOGIN ===================== */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1. validate fields
    if (!email || !password) {
      return res.status(400).json({ message: "Please fill all fields" });
    }

    // 2. find user
    const user = await User.findOne({ email });

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // 3. generate token
    const token = generateToken(user._id);

    // 4. send response
    res.status(200).json({
      id: user._id,
      fname: user.fname,
      lname: user.lname,
      email: user.email,
      phone: user.phone,
      token,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

/* ===================== GET ME ===================== */
router.get("/me", protect, async (req, res) => {
  res.status(200).json(req.user);
});

/* ===================== JWT ===================== */
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

export default router;
