/**
 * Task model definition for MongoDB
 * Defines schema with title, status, priority, and createdAt fields
 * Includes database index for efficient pagination and filtering
 */

const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  status: {
    type: String,
    enum: ["todo", "doing", "done"],
    default: "todo",
  },
  priority: {
    type: String,
    enum: ["low", "medium", "high"],
    default: "medium",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Index for pagination and filtering
taskSchema.index({ createdAt: -1, status: 1 });

module.exports = mongoose.model("Task", taskSchema);
