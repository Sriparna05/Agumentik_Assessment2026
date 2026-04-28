const express = require("express");
const Task = require("../models/Task");
const auth = require("../middleware/auth");
const router = express.Router();

// Helper to calculate priority on the fly
const calculatePriority = (task) => {
  const now = new Date();
  const deadline = new Date(task.deadline);
  if (task.status === "Completed") return -1; // Lowest priority
  if (deadline < now) return 1000; // Overdue = Highest priority
  const hoursLeft = (deadline - now) / (1000 * 60 * 60);
  return 100 / (hoursLeft || 1); // Closer deadline = higher priority
};

router.get("/", auth, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).lean();
    // Dynamic Sorting: Overdue > Highest Priority > Earliest Created
    tasks.forEach((t) => (t.priorityScore = calculatePriority(t)));
    tasks.sort((a, b) => {
      if (b.priorityScore !== a.priorityScore)
        return b.priorityScore - a.priorityScore;
      return new Date(a.createdAt) - new Date(b.createdAt);
    });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", auth, async (req, res) => {
  try {
    const task = new Task({ ...req.body, user: req.user.id });
    await task.save();
    req.app.get("io").to(req.user.id).emit("taskUpdate"); // Real-time emit
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true },
    );
    req.app.get("io").to(req.user.id).emit("taskUpdate");
    res.json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    req.app.get("io").to(req.user.id).emit("taskUpdate");
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
