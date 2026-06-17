const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Task = require('../models/Task');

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

// Get Tasks
router.get('/', authMiddleware, async (req, res) => {
  const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(tasks);
});

// Add Task
router.post('/', authMiddleware, async (req, res) => {
  const newTask = new Task({ title: req.body.title, user: req.user.id });
  const savedTask = await newTask.save();
  res.json(savedTask);
});

// Toggle Task Status (Complete/Incomplete)
router.put('/:id', authMiddleware, async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (task) {
    task.completed = !task.completed;
    await task.save();
    res.json(task);
  } else { res.status(404).json({ message: 'Task nahi mila' }); }
});

// Delete Task
router.delete('/:id', authMiddleware, async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: 'Task deleted' });
});

module.exports = router;