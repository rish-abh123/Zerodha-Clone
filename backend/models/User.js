const mongoose = require("mongoose");

// Define the structure (schema) of a User document
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    trim: true, // removes extra spaces
  },
  email: {
    type: String,
    required: true,
    unique: true, // no duplicate emails
    lowercase: true, // converts email to lowercase
  },
  password: {
    type: String,
    required: true,
    minlength: 6, // minimum length
  },
  createdAt: {
    type: Date,
    default: Date.now, // automatically set the time
  },
});

// Create a model (User) based on the schema
const User = mongoose.model("User", userSchema);

module.exports = User;
