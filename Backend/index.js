const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// 👇 1. YAHAN AUTH ROUTES KO IMPORT KARO
const authRoutes = require('./routes/auth'); 

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// 👇 2. YAHAN AUTH ROUTES KO REGISTER KARO (TAAKI MOBILE IS ADDRESS PAR BAAT KAR SAKE)
app.use('/api/auth', authRoutes);

// Test Route
app.get('/', (req, res) => {
  res.send('Productivity AI Toolkit Backend is Running! 🚀');
});

// Database Connection & Server Port
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Database Connected Successfully... 🔌');
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
  })
  .catch(err => {
    console.error('Database connection error:', err.message);
  });