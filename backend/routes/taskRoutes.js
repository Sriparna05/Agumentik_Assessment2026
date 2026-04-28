const express = require("express");
const Task = require("../models/Task");
const auth = require("../middleware/authMiddleware");
const router = express.Router();

// Helper: Calculate Dynamic Priority
const calculatePriority = (task) => {
  if (task.status === "Completed") return -1;
  const now = new Date();
  const deadline = new Date(task.deadline);
  if (deadline < now) return 9999; // Overdue = Highest
  const hoursLeft = (deadline - now) / (1000 * 60 * 60);
  return 1000 / (hoursLeft || 1);
};

// GET Insights Dashboard Data
router.get("/insights", auth, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id });
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "Completed").length;
    const pending = total - completed;

    const todayStr = new Date().toDateString();
    const dailyActivity = tasks.filter(
      (t) =>
        t.status === "Completed" &&
        new Date(t.updatedAt).toDateString() === todayStr,
    ).length;

    const categories = {};
    tasks.forEach((t) => {
      categories[t.category] = (categories[t.category] || 0) + 1;
    });
    const mostActiveCategory =
      Object.keys(categories).sort(
        (a, b) => categories[b] - categories[a],
      )[0] || "None";

    res.json({ total, completed, pending, dailyActivity, mostActiveCategory });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET All Tasks
router.get("/", auth, async (req, res) => {
  try {
    let tasks = await Task.find({ user: req.user.id }).lean();
    tasks = tasks.map((t) => ({ ...t, priorityScore: calculatePriority(t) }));

    // Sort Priority DESC, createdAt ASC
    tasks.sort((a, b) => {
      if (b.priorityScore !== a.priorityScore)
        return b.priorityScore - a.priorityScore;
      return new Date(a.createdAt) - new Date(b.createdAt);
    });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST Create Task
router.post("/", auth, async (req, res) => {
  try {
    const task = new Task({ ...req.body, user: req.user.id });
    await task.save();
    req.app.get("io").to(req.user.id).emit("task_updated");
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT Update Task
router.put("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true },
    );
    req.app.get("io").to(req.user.id).emit("task_updated");
    res.json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE Task
router.delete("/:id", auth, async (req, res) => {
  try {
    await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    req.app.get("io").to(req.user.id).emit("task_updated");
    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
