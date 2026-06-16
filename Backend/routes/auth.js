const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/User'); // Humne jo model banaya tha

// ==========================================
// 🚀 1. REAL REGISTER ROUTE
// ==========================================
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    console.log("📥 Backend par register request aayi:", { name, email });

    // Check karo user pehle se register toh nahi hai
    const userExists = await User.findOne({ email });
    if (userExists) {
      console.log("⚠️ Register Fail: Email pehle se maujood hai.");
      return res.status(400).json({ message: 'Email already exists!' });
    }

    // Password ko Hash (Encrypt) karo
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Naya User database mein save karo
    const newUser = new User({
      name,
      email,
      password: hashedPassword
    });

    await newUser.save();
    console.log("💾 User Successfully Saved in MongoDB! 🎉");

    return res.status(201).json({
      message: "User registered successfully! 🚀",
      token: "real-database-user-created-token" 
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

    // Check karo user database mein hai ya nahi
    const user = await User.findOne({ email });
    if (!user) {
      console.log("⚠️ Login Fail: Email nahi mila.");
      return res.status(400).json({ message: 'Invalid Email or Password!' });
    }

    // Password match karo
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log("⚠️ Login Fail: Password galat hai.");
      return res.status(400).json({ message: 'Invalid Email or Password!' });
    }

    console.log(`🔓 User [${user.name}] successfully logged in! 🎉`);

    return res.status(200).json({
      message: "Login successful! Welcome back 🚀",
      token: "real-database-login-token",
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