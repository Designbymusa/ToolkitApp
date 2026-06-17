const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Note = require('../models/Note'); // models ke andar jo aapne Note.js banayi hai

const JWT_SECRET = process.env.JWT_SECRET || "Musa_Secret_Key_12345";

// Token Verify karne ka Middleware
const authMiddleware = (req, res, next) => {
  const authHeader = req.header('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

// 📥 1. CREATE NOTE ROUTE (Post Request)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, content } = req.body;
    console.log("📥 Backend par note save karne ki request aayi:", { title });

    const newNote = new Note({
      title,
      content,
      user: req.user.id
    });

    const savedNote = await newNote.save();
    console.log("💾 Note MongoDB mein save ho gaya! 🎉");
    res.status(201).json(savedNote);
  } catch (error) {
    console.error("❌ Note Save Error:", error.message);
    res.status(500).json({ message: 'Server error, note save nahi ho saka' });
  }
});

// 📤 2. GET ALL NOTES ROUTE (Fetch Request)
router.get('/', authMiddleware, async (req, res) => {
  try {
    console.log("📥 Backend se notes fetch kiye ja rahe hain...");
    const notes = await Note.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(notes);
  } catch (error) {
    console.error("❌ Note Fetch Error:", error.message);
    res.status(500).json({ message: 'Server error, notes fetch nahi ho sake' });
  }
});
// 📝 3. UPDATE NOTE ROUTE (Put Request)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { title, content } = req.body;
    let note = await Note.findById(req.params.id);

    if (!note) return res.status(404).json({ message: 'Note nahi mila' });
    if (note.user.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    note = await Note.findByIdAndUpdate(req.params.id, { $set: { title, content } }, { new: true });
    res.json(note);
  } catch (error) {
    res.status(500).json({ message: 'Server error, update nahi ho saka' });
  }
});

// 🗑️ 4. DELETE NOTE ROUTE (Delete Request)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) return res.status(404).json({ message: 'Note nahi mila' });
    if (note.user.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    await Note.findByIdAndDelete(req.params.id);
    res.json({ message: 'Note successfully delete ho gaya 🎉' });
  } catch (error) {
    res.status(500).json({ message: 'Server error, delete nahi ho saka' });
  }
});

module.exports = router;