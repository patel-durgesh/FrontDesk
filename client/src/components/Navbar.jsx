import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../context/authStore";
import {
  FiLogOut,
  FiHome,
  FiCheckSquare,
  FiCpu,
  FiVideo,
} from "react-icons/fi";
import "../styles/Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h2>AI Supervisor</h2>
        </div>

        <ul className="navbar-menu">
          <li>
            <a onClick={() => navigate("/dashboard")} className="nav-link">
              <FiHome /> Dashboard
            </a>
          </li>
          <li>
            <a onClick={() => navigate("/tasks")} className="nav-link">
              <FiCheckSquare /> Tasks
            </a>
          </li>
          <li>
            <a onClick={() => navigate("/agents")} className="nav-link">
              <FiCpu /> Agents
            </a>
          </li>
          <li>
            <a onClick={() => navigate("/meetings")} className="nav-link">
              <FiVideo /> Meetings
            </a>
          </li>
        </ul>

        <div className="navbar-user">
          <span className="user-name">{user?.name}</span>
          <button className="btn-logout" onClick={handleLogout} title="Logout">
            <FiLogOut /> Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
