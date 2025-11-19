const Meeting = require("../models/Meeting");
const { AccessToken } = require("livekit-server-sdk");

// Create meeting
exports.createMeeting = async (req, res) => {
  try {
    const { title, description, type, participants } = req.body;

    const meeting = new Meeting({
      title,
      description,
      type: type || "video",
      participants,
    });

    await meeting.save();
    await meeting.populate("participants.userId");

    res.status(201).json({
      message: "Meeting created successfully",
      meeting,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all meetings
exports.getMeetings = async (req, res) => {
  try {
    const { status } = req.query;

    let filter = {};
    if (status) filter.status = status;

    const meetings = await Meeting.find(filter)
      .populate("participants.userId")
      .sort({ createdAt: -1 });

    res.json({
      count: meetings.length,
      meetings,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get meeting by ID
exports.getMeeting = async (req, res) => {
  try {
    const meeting = await Meeting.findById(req.params.id).populate(
      "participants.userId"
    );

    if (!meeting) {
      return res.status(404).json({ message: "Meeting not found" });
    }

    res.json({ meeting });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Generate LiveKit token
exports.generateToken = async (req, res) => {
  try {
    const { meetingId, participantName } = req.body;

    const meeting = await Meeting.findById(meetingId);
    if (!meeting) {
      return res.status(404).json({ message: "Meeting not found" });
    }

    // Generate room name
    const roomName = `meeting-${meetingId}`;
    const at = new AccessToken(
      process.env.LIVEKIT_API_KEY,
      process.env.LIVEKIT_API_SECRET
    );

    at.addGrant({
      room: roomName,
      roomJoin: true,
      canPublish: true,
      canPublishData: true,
      canSubscribe: true,
    });

    const token = at.toJwt();

    // Update meeting
    meeting.liveKitRoomName = roomName;
    meeting.liveKitToken = token;
    await meeting.save();

    res.json({
      message: "Token generated successfully",
      token,
      roomName,
      liveKitUrl: process.env.LIVEKIT_URL,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Start meeting
exports.startMeeting = async (req, res) => {
  try {
    const meeting = await Meeting.findById(req.params.id);

    if (!meeting) {
      return res.status(404).json({ message: "Meeting not found" });
    }

    meeting.status = "in_progress";
    meeting.startedAt = new Date();
    await meeting.save();

    res.json({
      message: "Meeting started",
      meeting,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// End meeting
exports.endMeeting = async (req, res) => {
  try {
    const meeting = await Meeting.findById(req.params.id);

    if (!meeting) {
      return res.status(404).json({ message: "Meeting not found" });
    }

    meeting.status = "completed";
    meeting.endedAt = new Date();
    meeting.duration = Math.floor((meeting.endedAt - meeting.startedAt) / 1000);
    await meeting.save();

    res.json({
      message: "Meeting ended",
      meeting,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add participant to meeting
exports.addParticipant = async (req, res) => {
  try {
    const { userId, name, role } = req.body;
    const meeting = await Meeting.findById(req.params.id);

    if (!meeting) {
      return res.status(404).json({ message: "Meeting not found" });
    }

    meeting.participants.push({
      userId,
      name,
      role: role || "observer",
      joinedAt: new Date(),
    });

    await meeting.save();
    await meeting.populate("participants.userId");

    res.json({
      message: "Participant added",
      meeting,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
