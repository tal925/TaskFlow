const express = require("express");
const router = express.Router();
const projectsController = require("../controllers/projectsController");

// Projects
router.get("/", projectsController.getAllProjects);
router.post("/", projectsController.createProject);

// Tasks
router.post("/:projectId/tasks", projectsController.addTask);

router.patch(
  "/:projectId/tasks/:taskId",
  projectsController.updateTaskStatus
);

router.delete(
  "/:projectId/tasks/:taskId",
  projectsController.deleteTask
);

module.exports = router;