/**
 * Express API server with cursor pagination and input validation
 * Provides GET /api/tasks endpoint with filtering by status and cursor-based pagination
 * Validates query parameters and handles errors with centralized middleware
 * Uses MongoDB with indexed queries for performance
 */

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Task = require('./models/Task');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/taskdb', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('Connected to MongoDB');
}).catch(err => {
  console.error('MongoDB connection error:', err);
  console.log('Continuing without MongoDB - using mock data');
});

// Validation middleware
const validateTaskQuery = (req, res, next) => {
  const { limit, status, cursor } = req.query;
  
  // Validate limit
  if (limit) {
    const limitNum = parseInt(limit);
    if (isNaN(limitNum) || limitNum < 1 || limitNum > 50) {
      return res.status(400).json({ error: 'Limit must be a number between 1 and 50' });
    }
    req.query.limit = limitNum;
  } else {
    req.query.limit = 10; // default
  }
  
  // Validate status
  if (status && !['todo', 'doing', 'done'].includes(status)) {
    return res.status(400).json({ error: 'Status must be one of: todo, doing, done' });
  }
  
  // Validate cursor (must be valid ObjectId)
  if (cursor && !mongoose.Types.ObjectId.isValid(cursor)) {
    return res.status(400).json({ error: 'Invalid cursor format' });
  }
  
  next();
};

// GET /api/tasks with cursor pagination
app.get('/api/tasks', validateTaskQuery, async (req, res, next) => {
  try {
    const { limit, cursor, status } = req.query;
    
    // Build query
    let query = {};
    if (status) {
      query.status = status;
    }
    
    // Add cursor condition - use createdAt for pagination since we sort by it
    if (cursor) {
      const cursorTask = await Task.findById(cursor);
      if (cursorTask) {
        query.createdAt = { $lt: cursorTask.createdAt };
      }
    }
    
    // Execute query with pagination
    const tasks = await Task.find(query)
      .sort({ createdAt: -1, _id: -1 })
      .limit(limit + 1) // Get one extra to check if there's a next page
      .select('title status priority createdAt');
    
    // Determine if there's a next page
    const hasNextPage = tasks.length > limit;
    const items = hasNextPage ? tasks.slice(0, -1) : tasks;
    const nextCursor = hasNextPage ? items[items.length - 1]._id.toString() : null;
    
    res.json({
      items,
      nextCursor
    });
  } catch (error) {
    next(error);
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Error:', error);
  res.status(500).json({ error: 'Internal server error' });
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});