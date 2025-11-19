const express = require("express");
const router = express.Router();
const {
  createMeeting,
  getMeetings,
  getMeeting,
  generateToken,
  startMeeting,
  endMeeting,
  addParticipant,
} = require("../controllers/meetingController");
const { authMiddleware } = require("../middleware/auth");

// All routes protected
router.use(authMiddleware);

router.post("/", createMeeting);
router.get("/", getMeetings);
router.get("/:id", getMeeting);
router.post("/:id/start", startMeeting);
router.post("/:id/end", endMeeting);
router.post("/:id/token", generateToken);
router.post("/:id/participants", addParticipant);

module.exports = router;
