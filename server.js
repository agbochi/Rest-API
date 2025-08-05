// Load environment variables from .env
require('dotenv').config({ path: './config/.env' });

// Import required packages
const express = require('express');
const mongoose = require('mongoose');
const User = require('./models/User'); // Import User model

// Initialize Express app
const app = express();

// Middleware to parse incoming JSON data
app.use(express.json());

// Connect to MongoDB using mongoose
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch((err) => console.error('❌ DB connection error:', err));

// ===================== ROUTES ===================== //

// GET: Return all users
app.get('/users', async (req, res) => {
  try {
    const users = await User.find(); // Get all users
    res.status(200).json(users);     // Return as JSON
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST: Add a new user
app.post('/users', async (req, res) => {
  try {
    const newUser = new User(req.body);      // Create a new user from request body
    const savedUser = await newUser.save();  // Save to database
    res.status(201).json(savedUser);         // Return the saved user
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT: Edit a user by ID
app.put('/users/:id', async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,    // ID from URL
      req.body,         // New data
      { new: true }     // Return updated user
    );
    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE: Remove a user by ID
app.delete('/users/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id); // Delete by ID
    res.status(200).json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ===================== START SERVER ===================== //

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
