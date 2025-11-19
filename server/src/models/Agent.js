const mongoose = require("mongoose");

const agentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please provide an agent name"],
    trim: true,
  },
  description: {
    type: String,
    default: null,
  },
  type: {
    type: String,
    enum: ["ai", "human", "hybrid"],
    default: "ai",
  },
  status: {
    type: String,
    enum: ["idle", "busy", "offline"],
    default: "offline",
  },
  capabilities: {
    type: [String],
    default: [],
  },
  supervisor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  model: {
    type: String,
    default: "gpt-4",
  },
  configuration: {
    temperature: { type: Number, min: 0, max: 1, default: 0.7 },
    maxTokens: { type: Number, default: 2000 },
    systemPrompt: { type: String, default: null },
  },
  taskCount: {
    type: Number,
    default: 0,
  },
  successRate: {
    type: Number,
    min: 0,
    max: 100,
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

module.exports = mongoose.model("Agent", agentSchema);
