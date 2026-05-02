const router = require("express").Router();
const Project = require("../models/Project");
const auth = require("../middleware/auth");
const role = require("../middleware/role");

// create project (Admin only)
router.post("/", auth, role("Admin"), async (req, res) => {
  const project = await Project.create(req.body);
  res.json(project);
});

// get all projects
router.get("/", auth, async (req, res) => {
  const projects = await Project.find().populate("members");
  res.json(projects);
});

module.exports = router;