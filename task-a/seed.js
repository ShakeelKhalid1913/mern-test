/**
 * Database seeding script for Task API
 * Creates 150 sample tasks with random status, priority, and creation dates
 * Run with: npm run seed
 */

const mongoose = require("mongoose");
const Task = require("./models/Task");

const statuses = ["todo", "doing", "done"];
const priorities = ["low", "medium", "high"];

async function seedTasks() {
  try {
    await mongoose.connect("mongodb://localhost:27017/taskdb", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("Connected to MongoDB");

    // Clear existing tasks
    await Task.deleteMany({});
    console.log("Cleared existing tasks");

    // Create 150 tasks
    const tasks = [];
    for (let i = 1; i <= 150; i++) {
      tasks.push({
        title: `Task ${i}`,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        priority: priorities[Math.floor(Math.random() * priorities.length)],
        createdAt: new Date(
          Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000
        ), // Random date within last 30 days
      });
    }

    await Task.insertMany(tasks);
    console.log("Created 150 tasks");

    mongoose.connection.close();
    console.log("Done!");
  } catch (error) {
    console.error("Error seeding tasks:", error);
    process.exit(1);
  }
}

seedTasks();
