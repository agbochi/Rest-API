// Import mongoose
const mongoose = require('mongoose');

// Define the schema for a User
const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true // name is required
  },
  email: {
    type: String,
    required: true, // email is required
    unique: true    // no duplicate emails
  },
  age: {
    type: Number
  }
});

// Export the User model so we can use it in server.js
module.exports = mongoose.model('User', UserSchema);
