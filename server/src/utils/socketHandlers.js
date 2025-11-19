const Task = require("../models/Task");
const Agent = require("../models/Agent");

module.exports = (socket, io) => {
  // AI Agent connected
  socket.on("agent:connect", (data) => {
    console.log(`Agent ${data.agentId} connected`);
    socket.join(`agent:${data.agentId}`);
    socket.emit("agent:connected", { status: "ok" });
  });

  // Task assignment
  socket.on("task:assign", async (data) => {
    try {
      const task = await Task.findById(data.taskId);
      if (task) {
        task.assignedAgent = data.agentId;
        task.status = "in_progress";
        await task.save();

        io.to(`agent:${data.agentId}`).emit("task:assigned", {
          taskId: task._id,
          title: task.title,
          description: task.description,
        });

        io.to(`supervisor:${task.supervisor}`).emit("task:updated", { task });
      }
    } catch (error) {
      console.error("Task assignment error:", error);
    }
  });

  // Task completion
  socket.on("task:complete", async (data) => {
    try {
      const task = await Task.findById(data.taskId);
      if (task) {
        task.status = "completed";
        task.completedAt = new Date();
        await task.save();

        io.to(`supervisor:${task.supervisor}`).emit("task:completed", { task });
      }
    } catch (error) {
      console.error("Task completion error:", error);
    }
  });

  // Request human supervision
  socket.on("supervision:request", async (data) => {
    try {
      const task = await Task.findById(data.taskId);
      if (task) {
        task.humanInput = {
          status: true,
          feedback: data.reason,
        };
        await task.save();

        io.to(`supervisor:${task.supervisor}`).emit("supervision:requested", {
          taskId: task._id,
          reason: data.reason,
          agentId: data.agentId,
        });
      }
    } catch (error) {
      console.error("Supervision request error:", error);
    }
  });

  // Human approval
  socket.on("supervision:approve", async (data) => {
    try {
      const task = await Task.findById(data.taskId);
      if (task) {
        task.humanInput = {
          ...task.humanInput,
          status: false,
          approvedAt: new Date(),
          approvedBy: data.supervisorId,
        };
        await task.save();

        io.to(`agent:${task.assignedAgent}`).emit("task:approved", {
          taskId: task._id,
        });
      }
    } catch (error) {
      console.error("Supervision approval error:", error);
    }
  });

  // Real-time chat/communication
  socket.on("message:send", async (data) => {
    io.to(`supervisor:${data.supervisorId}`).emit("message:received", {
      from: data.from,
      message: data.message,
      timestamp: new Date(),
    });

    io.to(`agent:${data.agentId}`).emit("message:received", {
      from: data.from,
      message: data.message,
      timestamp: new Date(),
    });
  });

  // Supervisor join room
  socket.on("supervisor:join", (data) => {
    socket.join(`supervisor:${data.supervisorId}`);
    console.log(`Supervisor ${data.supervisorId} joined room`);
  });

  // Disconnect
  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
};
