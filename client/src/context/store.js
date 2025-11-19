import { create } from "zustand";

export const useTaskStore = create((set) => ({
  tasks: [],
  isLoading: false,
  error: null,

  fetchTasks: async (token) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch("http://localhost:5000/api/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) throw new Error("Failed to fetch tasks");

      const data = await response.json();
      set({ tasks: data.tasks, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  createTask: async (taskData, token) => {
    try {
      const response = await fetch("http://localhost:5000/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(taskData),
      });

      if (!response.ok) throw new Error("Failed to create task");

      const data = await response.json();
      set((state) => ({ tasks: [...state.tasks, data.task] }));
      return data.task;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  updateTask: async (taskId, updates, token) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/tasks/${taskId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(updates),
        }
      );

      if (!response.ok) throw new Error("Failed to update task");

      const data = await response.json();
      set((state) => ({
        tasks: state.tasks.map((t) => (t._id === taskId ? data.task : t)),
      }));
      return data.task;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  deleteTask: async (taskId, token) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/tasks/${taskId}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!response.ok) throw new Error("Failed to delete task");

      set((state) => ({
        tasks: state.tasks.filter((t) => t._id !== taskId),
      }));
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },
}));

export const useAgentStore = create((set) => ({
  agents: [],
  isLoading: false,
  error: null,

  fetchAgents: async (token) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch("http://localhost:5000/api/agents", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) throw new Error("Failed to fetch agents");

      const data = await response.json();
      set({ agents: data.agents, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  createAgent: async (agentData, token) => {
    try {
      const response = await fetch("http://localhost:5000/api/agents", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(agentData),
      });

      if (!response.ok) throw new Error("Failed to create agent");

      const data = await response.json();
      set((state) => ({ agents: [...state.agents, data.agent] }));
      return data.agent;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },
}));

export const useMeetingStore = create((set) => ({
  meetings: [],
  isLoading: false,
  error: null,

  fetchMeetings: async (token) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch("http://localhost:5000/api/meetings", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) throw new Error("Failed to fetch meetings");

      const data = await response.json();
      set({ meetings: data.meetings, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },
}));
