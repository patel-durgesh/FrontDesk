import React, { useEffect, useState } from "react";
import { useAuthStore } from "../context/authStore";
import { useAgentStore } from "../context/store";
import "../styles/Agents.css";

function Agents() {
  const { token } = useAuthStore();
  const { agents, fetchAgents, createAgent } = useAgentStore();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    type: "ai",
    model: "gpt-4",
    capabilities: "",
  });

  useEffect(() => {
    if (token) {
      fetchAgents(token);
    }
  }, [token, fetchAgents]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const agentData = {
        ...formData,
        capabilities: formData.capabilities.split(",").map((c) => c.trim()),
      };
      await createAgent(agentData, token);
      setFormData({
        name: "",
        description: "",
        type: "ai",
        model: "gpt-4",
        capabilities: "",
      });
      setShowForm(false);
      fetchAgents(token);
    } catch (error) {
      console.error("Create agent error:", error);
    }
  };

  return (
    <div className="agents-container">
      <div className="agents-header">
        <h1>AI Agents Management</h1>
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Cancel" : "Create Agent"}
        </button>
      </div>

      {showForm && (
        <form className="agent-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Agent Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="type">Type</label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option value="ai">AI</option>
                <option value="human">Human</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="model">Model</label>
              <select
                id="model"
                name="model"
                value={formData.model}
                onChange={handleChange}
              >
                <option value="gpt-4">GPT-4</option>
                <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                <option value="claude">Claude</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="capabilities">Capabilities (comma-separated)</label>
            <input
              type="text"
              id="capabilities"
              name="capabilities"
              value={formData.capabilities}
              onChange={handleChange}
              placeholder="e.g., task_automation, data_analysis, reporting"
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Create Agent
          </button>
        </form>
      )}

      <div className="agents-grid">
        {agents.length === 0 ? (
          <p className="empty-state">No agents created yet.</p>
        ) : (
          agents.map((agent) => (
            <div key={agent._id} className="agent-card">
              <h3>{agent.name}</h3>
              <p className="description">{agent.description}</p>
              <div className="agent-info">
                <p>
                  <strong>Type:</strong> {agent.type}
                </p>
                <p>
                  <strong>Model:</strong> {agent.model}
                </p>
                <p>
                  <strong>Status:</strong>{" "}
                  <span className={`status ${agent.status}`}>
                    {agent.status}
                  </span>
                </p>
                <p>
                  <strong>Success Rate:</strong> {agent.successRate}%
                </p>
              </div>
              <div className="capabilities">
                {agent.capabilities.map((cap, idx) => (
                  <span key={idx} className="capability-tag">
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Agents;
