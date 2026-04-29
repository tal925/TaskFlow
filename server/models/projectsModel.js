const mongoose = require("mongoose");

// ===== Task Schema =====
const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    default: "todo",
  },
});

// ===== Project Schema =====
const projectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: String,
  createdDate: String,
  tasks: [taskSchema],
});

module.exports = mongoose.model("Project", projectSchema);
