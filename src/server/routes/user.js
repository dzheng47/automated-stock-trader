// routes/users.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');

// POST /api/users/signup – Create a new user
router.post('/signup', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    // Create and save a new user (remember: hash the password in production)
    const newUser = new User({ username, email, password });
    await newUser.save();
    res.status(201).json({ message: 'User created successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error creating user' });
  }
});

// POST /api/users/login – Authenticate a user (simplified)
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    // In production, return a token (e.g., JWT) instead of the full user object
    res.json({ message: 'Login successful', user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error logging in' });
  }
});

module.exports = router;
