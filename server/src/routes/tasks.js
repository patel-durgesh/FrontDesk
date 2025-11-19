const express = require("express");
const router = express.Router();
const {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
  requestSupervision,
} = require("../controllers/taskController");
const { authMiddleware } = require("../middleware/auth");

// All routes protected
router.use(authMiddleware);

router.post("/", createTask);
router.get("/", getTasks);
router.get("/:id", getTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);
router.post("/:id/request-supervision", requestSupervision);

module.exports = router;
