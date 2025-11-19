import React, { useEffect } from "react";
import { useAuthStore } from "../context/authStore";
import { useMeetingStore } from "../context/store";
import "../styles/Meetings.css";

function Meetings() {
  const { token } = useAuthStore();
  const { meetings, fetchMeetings } = useMeetingStore();

  useEffect(() => {
    if (token) {
      fetchMeetings(token);
    }
  }, [token, fetchMeetings]);

  return (
    <div className="meetings-container">
      <h1>Video Meetings</h1>

      <div className="meetings-list">
        {meetings.length === 0 ? (
          <p className="empty-state">No meetings scheduled.</p>
        ) : (
          meetings.map((meeting) => (
            <div key={meeting._id} className="meeting-card">
              <h3>{meeting.title}</h3>
              <p>{meeting.description}</p>
              <div className="meeting-info">
                <p>
                  <strong>Type:</strong> {meeting.type}
                </p>
                <p>
                  <strong>Status:</strong>{" "}
                  <span className={`status ${meeting.status}`}>
                    {meeting.status}
                  </span>
                </p>
                <p>
                  <strong>Participants:</strong> {meeting.participants.length}
                </p>
              </div>
              <button className="btn btn-primary">Join Meeting</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Meetings;
