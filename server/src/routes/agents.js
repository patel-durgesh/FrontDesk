const express = require("express");
const router = express.Router();
const {
  createAgent,
  getAgents,
  getAgent,
  updateAgent,
  deleteAgent,
  getAgentStatus,
  executeAction,
} = require("../controllers/agentController");
const { authMiddleware } = require("../middleware/auth");

// All routes protected
router.use(authMiddleware);

router.post("/", createAgent);
router.get("/", getAgents);
router.get("/:id", getAgent);
router.put("/:id", updateAgent);
router.delete("/:id", deleteAgent);
router.get("/:id/status", getAgentStatus);
router.post("/:id/execute", executeAction);

module.exports = router;
