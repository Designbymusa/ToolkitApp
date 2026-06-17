const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken'); // 👈 Asli JWT Token banane ke liye import kiya
const User = require('../models/User'); 

// JWT Secret (Agar aapne .env mein nahi banaya toh yeh fallback chalega)
const JWT_SECRET = process.env.JWT_SECRET || "Musa_Secret_Key_12345";

// ==========================================
// 🚀 1. REAL REGISTER ROUTE
// ==========================================
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    console.log("📥 Backend par register request aayi:", { name, email });

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'Email already exists!' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      name,
      email,
      password: hashedPassword
    });

    await newUser.save();
    console.log("💾 User Successfully Saved in MongoDB! 🎉");

    // ✅ ASLI JWT TOKEN GENERATE KIYA REGISTER PAR
    const token = jwt.sign({ id: newUser._id }, JWT_SECRET, { expiresIn: '7d' });

    return res.status(201).json({
      message: "User registered successfully! 🚀",
      token: token 
    });

  } catch (error) {
    console.error("❌ Register Error:", error.message);
    res.status(500).json({ message: "Server error, please try again." });
  }
});

// ==========================================
// 🔓 2. REAL LOGIN ROUTE
// ==========================================
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("📥 Login request aayi hai:", { email });

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid Email or Password!' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid Email or Password!' });
    }

    console.log(`🔓 User [${user.name}] successfully logged in! 🎉`);

    // ✅ ASLI JWT TOKEN GENERATE KIYA LOGIN PAR (User ID encode kar di)
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });

    return res.status(200).json({
      message: "Login successful! Welcome back 🚀",
      token: token, // 👈 Ab real encrypted string jayegi mobile app ke paas
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    console.error("❌ Login Error:", error.message);
    res.status(500).json({ message: "Server error, please try again." });
  }
});

module.exports = router;