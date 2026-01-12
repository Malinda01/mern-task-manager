const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
// Replace 'YOUR_CONNECTION_STRING' with your actual MongoDB URL later
mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/taskmanager")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// --- MODEL ---
const TaskSchema = new mongoose.Schema({
  todo: String,
  isComplete: Boolean,
});
const TaskModel = mongoose.model("Task", TaskSchema);

// --- ROUTES ---

// 1. GET: Fetch all tasks
app.get("/get", (req, res) => {
  TaskModel.find()
    .then((result) => res.json(result))
    .catch((err) => res.json(err));
});

// 2. POST: Add new task
app.post("/add", (req, res) => {
  const task = req.body.task;
  TaskModel.create({
    todo: task,
    isComplete: false,
  })
    .then((result) => res.json(result))
    .catch((err) => res.json(err));
});

// 3. PUT: Update task status
app.put("/update/:id", (req, res) => {
  const { id } = req.params;
  TaskModel.findById(id)
    .then((task) => {
      task.isComplete = !task.isComplete; // Toggle status
      task.save();
      res.json(task);
    })
    .catch((err) => res.json(err));
});

// 4. DELETE: Delete task
app.delete("/delete/:id", (req, res) => {
  const { id } = req.params;
  TaskModel.findByIdAndDelete(id)
    .then((result) => res.json(result))
    .catch((err) => res.json(err));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
