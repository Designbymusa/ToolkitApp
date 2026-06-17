const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Expense = require('../models/Expense');

const JWT_SECRET = process.env.JWT_SECRET || "Musa_Secret_Key_12345";

const authMiddleware = (req, res, next) => {
  const authHeader = req.header('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) return res.status(401).json({ message: 'No token' });
  try {
    const decoded = jwt.verify(authHeader.split(' ')[1], JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) { res.status(401).json({ message: 'Invalid token' }); }
};

// Get Expenses
router.get('/', authMiddleware, async (req, res) => {
  const expenses = await Expense.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(expenses);
});

// Add Expense
router.post('/', authMiddleware, async (req, res) => {
  const { title, amount, type } = req.body;
  const newExpense = new Expense({ title, amount, type, user: req.user.id });
  const savedExpense = await newExpense.save();
  res.json(savedExpense);
});

// Delete Expense
router.delete('/:id', authMiddleware, async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ message: 'Expense deleted' });
});

module.exports = router;