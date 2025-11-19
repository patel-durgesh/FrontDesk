import React, { useEffect } from "react";
import { useAuthStore } from "../context/authStore";
import { useTaskStore, useAgentStore } from "../context/store";
import "../styles/Dashboard.css";

function Dashboard() {
  const { user } = useAuthStore();
  const { token } = useAuthStore();
  const { tasks, fetchTasks } = useTaskStore();
  const { agents, fetchAgents } = useAgentStore();

  useEffect(() => {
    if (token) {
      fetchTasks(token);
      fetchAgents(token);
    }
  }, [token, fetchTasks, fetchAgents]);

  const activeTasks = tasks.filter((t) => t.status === "in_progress");
  const completedTasks = tasks.filter((t) => t.status === "completed");
  const activeAgents = agents.filter((a) => a.status === "idle");

  return (
    <div className="dashboard">
      <h1>Welcome, {user?.name}!</h1>

      <div className="dashboard-grid">
        <div className="card">
          <h3>Total Tasks</h3>
          <p className="stat">{tasks.length}</p>
        </div>

        <div className="card">
          <h3>Active Tasks</h3>
          <p className="stat">{activeTasks.length}</p>
        </div>

        <div className="card">
          <h3>Completed Tasks</h3>
          <p className="stat">{completedTasks.length}</p>
        </div>

        <div className="card">
          <h3>Available Agents</h3>
          <p className="stat">{activeAgents.length}</p>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Recent Tasks</h2>
        <div className="task-list">
          {tasks.slice(0, 5).map((task) => (
            <div key={task._id} className="task-item">
              <h4>{task.title}</h4>
              <span className={`status ${task.status}`}>{task.status}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Active Agents</h2>
        <div className="agent-list">
          {agents.slice(0, 5).map((agent) => (
            <div key={agent._id} className="agent-item">
              <h4>{agent.name}</h4>
              <span className={`status ${agent.status}`}>{agent.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
