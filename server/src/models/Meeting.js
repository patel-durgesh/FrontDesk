const mongoose = require("mongoose");

const meetingSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Please provide a meeting title"],
    trim: true,
  },
  description: {
    type: String,
    default: null,
  },
  status: {
    type: String,
    enum: ["scheduled", "in_progress", "completed", "cancelled"],
    default: "scheduled",
  },
  type: {
    type: String,
    enum: ["video", "audio", "text"],
    default: "video",
  },
  participants: [
    {
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
      name: String,
      role: { type: String, enum: ["supervisor", "agent", "observer"] },
      joinedAt: Date,
      leftAt: Date,
    },
  ],
  liveKitRoomName: {
    type: String,
    default: null,
  },
  liveKitToken: {
    type: String,
    default: null,
  },
  recordingId: {
    type: String,
    default: null,
  },
  startedAt: {
    type: Date,
    default: null,
  },
  endedAt: {
    type: Date,
    default: null,
  },
  duration: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Meeting", meetingSchema);
