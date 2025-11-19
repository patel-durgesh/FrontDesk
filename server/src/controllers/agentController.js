const Agent = require("../models/Agent");
const axios = require("axios");

// Create agent
exports.createAgent = async (req, res) => {
  try {
    const { name, description, type, capabilities, model, configuration } =
      req.body;

    const agent = new Agent({
      name,
      description,
      type: type || "ai",
      capabilities: capabilities || [],
      supervisor: req.userId,
      model: model || "gpt-4",
      configuration: configuration || {
        temperature: 0.7,
        maxTokens: 2000,
      },
    });

    await agent.save();

    res.status(201).json({
      message: "Agent created successfully",
      agent,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all agents for supervisor
exports.getAgents = async (req, res) => {
  try {
    const agents = await Agent.find({ supervisor: req.userId }).sort({
      createdAt: -1,
    });

    res.json({
      count: agents.length,
      agents,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get agent by ID
exports.getAgent = async (req, res) => {
  try {
    const agent = await Agent.findById(req.params.id);

    if (!agent) {
      return res.status(404).json({ message: "Agent not found" });
    }

    res.json({ agent });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update agent
exports.updateAgent = async (req, res) => {
  try {
    const { name, description, type, capabilities, configuration, status } =
      req.body;

    let agent = await Agent.findById(req.params.id);
    if (!agent) {
      return res.status(404).json({ message: "Agent not found" });
    }

    if (name) agent.name = name;
    if (description) agent.description = description;
    if (type) agent.type = type;
    if (capabilities) agent.capabilities = capabilities;
    if (configuration)
      agent.configuration = { ...agent.configuration, ...configuration };
    if (status) agent.status = status;

    agent.updatedAt = Date.now();

    await agent.save();

    res.json({
      message: "Agent updated successfully",
      agent,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete agent
exports.deleteAgent = async (req, res) => {
  try {
    const agent = await Agent.findByIdAndDelete(req.params.id);

    if (!agent) {
      return res.status(404).json({ message: "Agent not found" });
    }

    res.json({ message: "Agent deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get agent status
exports.getAgentStatus = async (req, res) => {
  try {
    const agent = await Agent.findById(req.params.id);

    if (!agent) {
      return res.status(404).json({ message: "Agent not found" });
    }

    res.json({
      id: agent._id,
      name: agent.name,
      status: agent.status,
      taskCount: agent.taskCount,
      successRate: agent.successRate,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Execute agent action (AI call)
exports.executeAction = async (req, res) => {
  try {
    const { agentId, prompt, context } = req.body;

    const agent = await Agent.findById(agentId);
    if (!agent) {
      return res.status(404).json({ message: "Agent not found" });
    }

    // Call OpenAI API
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: agent.model,
        messages: [
          {
            role: "system",
            content:
              agent.configuration.systemPrompt ||
              "You are a helpful AI assistant.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: agent.configuration.temperature,
        max_tokens: agent.configuration.maxTokens,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const result = response.data.choices[0].message.content;

    res.json({
      message: "Action executed successfully",
      result,
      agentId,
      tokensUsed: response.data.usage.total_tokens,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
