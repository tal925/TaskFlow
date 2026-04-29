const Project = require("../models/projectsModel");

// ================= GET ALL PROJECTS =================
const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= CREATE PROJECT =================
const createProject = async (req, res) => {
  try {
    const newProject = new Project({
      name: req.body.name,
      description: req.body.description,
      createdDate:
        req.body.createdDate || new Date().toISOString().split("T")[0],
      tasks: [],
    });

    const savedProject = await newProject.save();
    res.status(201).json(savedProject);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// ================= ADD TASK =================
const addTask = async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);

    if (!project) return res.status(404).json({ message: "Project not found" });

    const newTask = {
      title: req.body.title,
      status: req.body.status || "todo",
    };

    project.tasks.push(newTask);

    await project.save();

    res.status(201).json(project.tasks[project.tasks.length - 1]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= UPDATE TASK =================
const updateTaskStatus = async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);

    const task = project.tasks.id(req.params.taskId);

    if (!task) return res.status(404).json({ message: "Task not found" });

    task.status = req.body.status;

    await project.save();

    res.json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= DELETE TASK =================
const deleteTask = async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);

    project.tasks.pull(req.params.taskId);

    await project.save();

    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAllProjects,
  createProject,
  addTask,
  updateTaskStatus,
  deleteTask,
};
