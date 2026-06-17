const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());


// Routes Register (Safely require kiya taaki kabhi crash na ho)
app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes')); 
app.use('/api/tasks', require('./routes/tasks'));
app.use('/api/expenses', require('./routes/expenses'));

// Test Route
app.get('/', (req, res) => {
  res.send('Productivity AI Toolkit Backend is Running! 🚀');
});

// Dynamic Port System 🔥 (Musa Smart Logic)
const startServer = (portNumber) => {
  app.listen(portNumber, () => {
    console.log(`🚀 Server is running smoothly on port ${portNumber}`);
  })
  .on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`⚠️ Port ${portNumber} busy hai, agle port ${portNumber + 1} par try kar rahe hain...`);
      startServer(portNumber + 1); // Agar port busy hua toh khud agla check karega
    } else {
      console.error(err);
    }
  });
};

// Database Connection & Server Start
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Database Connected Successfully... 🔌');
    
    // Agar online server par ho toh wo wala port uthaye, nahi toh local PC par 5001 se start kare
    const initialPort = process.env.PORT ? parseInt(process.env.PORT) : 5001;
    startServer(initialPort); 
  })
  .catch(err => {
    console.error('Database connection error:', err.message);
  });