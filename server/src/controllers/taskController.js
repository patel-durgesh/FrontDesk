const Task = require("../models/Task");
const Agent = require("../models/Agent");

// Create task
exports.createTask = async (req, res) => {
  try {
    const { title, description, priority, assignedAgent } = req.body;

    const task = new Task({
      title,
      description,
      priority: priority || "medium",
      assignedAgent,
      supervisor: req.userId,
    });

    await task.save();
    await task.populate("assignedAgent supervisor");

    res.status(201).json({
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all tasks for supervisor
exports.getTasks = async (req, res) => {
  try {
    const { status, priority } = req.query;

    let filter = { supervisor: req.userId };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;

    const tasks = await Task.find(filter)
      .populate("assignedAgent supervisor")
      .sort({ createdAt: -1 });

    res.json({
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get task by ID
exports.getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate(
      "assignedAgent supervisor"
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ task });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update task
exports.updateTask = async (req, res) => {
  try {
    const { title, description, status, priority, assignedAgent, humanInput } =
      req.body;

    let task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (title) task.title = title;
    if (description) task.description = description;
    if (status) task.status = status;
    if (priority) task.priority = priority;
    if (assignedAgent) task.assignedAgent = assignedAgent;
    if (humanInput) {
      task.humanInput = {
        ...task.humanInput,
        ...humanInput,
        status: true,
      };
      if (humanInput.approved) {
        task.humanInput.approvedAt = new Date();
        task.humanInput.approvedBy = req.userId;
      }
    }

    task.updatedAt = Date.now();
    if (status === "completed") {
      task.completedAt = Date.now();
    }

    await task.save();
    await task.populate("assignedAgent supervisor");

    res.json({
      message: "Task updated successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete task
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Request human supervision
exports.requestSupervision = async (req, res) => {
  try {
    const { taskId, reason } = req.body;

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    task.humanInput = {
      status: true,
      feedback: reason,
    };

    await task.save();

    res.json({
      message: "Supervision requested",
      task,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
