import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./TechnicianDashboard.css";

function TechnicianDashboard() {
  const navigate = useNavigate();

  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [selectedIssue, setSelectedIssue] = useState(null);

  // Get logged-in technician details
  let user = {};

  try {
    user = JSON.parse(localStorage.getItem("user")) || {};
  } catch {
    user = {};
  }

  const technicianName =
    user.fullName || user.name || user.username || "Technician";

  const menuItems = [
    { name: "Dashboard", icon: "🏠" },
    { name: "My Assigned Issues", icon: "📋" },
    { name: "Job Details", icon: "🔍" },
    { name: "Update Work Status", icon: "🔄" },
    { name: "Submit Resolution", icon: "✅" },
    { name: "Work History", icon: "📁" },
    { name: "My Profile", icon: "👤" }
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const renderDashboard = () => (
    <>
      <div className="td-heading">
        <div>
          <h2>Dashboard Overview</h2>
          <p>Welcome back, {technicianName}. Here's your work overview.</p>
        </div>
        <span className="td-date">
          {new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
          })}
        </span>
      </div>

      <div className="td-stats">
        <div className="td-stat blue">
          <span>Assigned Issues</span>
          <h2>—</h2>
          <small>Waiting for backend data</small>
        </div>

        <div className="td-stat yellow">
          <span>Pending Tasks</span>
          <h2>—</h2>
          <small>Waiting for backend data</small>
        </div>

        <div className="td-stat purple">
          <span>In Progress</span>
          <h2>—</h2>
          <small>Waiting for backend data</small>
        </div>

        <div className="td-stat green">
          <span>Completed Tasks</span>
          <h2>—</h2>
          <small>Waiting for backend data</small>
        </div>
      </div>

      <div className="td-panel">
        <div className="td-panel-heading">
          <div>
            <h3>My Recent Assignments</h3>
            <p>Issues assigned to you by the coordinator.</p>
          </div>
          <button
            className="td-outline-btn"
            onClick={() => setActiveMenu("My Assigned Issues")}
          >
            View All
          </button>
        </div>

        <div className="td-empty">
          <span>📋</span>
          <h3>No assignments loaded</h3>
          <p>
            Your assigned water-related issues will appear here once the
            backend is connected.
          </p>
        </div>
      </div>

      <div className="td-panel">
        <h3>Quick Actions</h3>
        <p>Access your daily work activities.</p>

        <div className="td-quick-actions">
          <button onClick={() => setActiveMenu("My Assigned Issues")}>
            📋 View Assigned Issues
          </button>

          <button onClick={() => setActiveMenu("Update Work Status")}>
            🔄 Update Work Status
          </button>

          <button onClick={() => setActiveMenu("Submit Resolution")}>
            ✅ Submit Resolution
          </button>
        </div>
      </div>
    </>
  );

  const renderAssignedIssues = () => (
    <>
      <div className="td-heading">
        <div>
          <h2>My Assigned Issues</h2>
          <p>View all water-related issues assigned to you.</p>
        </div>
      </div>

      <div className="td-panel">
        <div className="td-empty">
          <span>📋</span>
          <h3>No assigned issues available</h3>
          <p>
            Issues assigned by the coordinator will appear here.
          </p>
        </div>
      </div>
    </>
  );

  const renderJobDetails = () => (
    <>
      <div className="td-heading">
        <div>
          <h2>Job Details</h2>
          <p>View the complete information about an assigned issue.</p>
        </div>
      </div>

      <div className="td-panel">
        {selectedIssue ? (
          <div className="td-job-details">
            <h3>Issue #{selectedIssue.id}</h3>
            <p>{selectedIssue.description}</p>
            <button onClick={() => setSelectedIssue(null)}>
              Back
            </button>
          </div>
        ) : (
          <div className="td-empty">
            <span>🔍</span>
            <h3>No job selected</h3>
            <p>
              Select an assigned issue to view its complete details.
              Job details will be available after backend integration.
            </p>
            <button
              className="td-primary-btn"
              onClick={() => setActiveMenu("My Assigned Issues")}
            >
              View Assigned Issues
            </button>
          </div>
        )}
      </div>
    </>
  );

  const renderUpdateStatus = () => (
    <>
      <div className="td-heading">
        <div>
          <h2>Update Work Status</h2>
          <p>Update the progress of your assigned water-related issues.</p>
        </div>
      </div>

      <div className="td-panel">
        <div className="td-empty">
          <span>🔄</span>
          <h3>No active assignments</h3>
          <p>
            You need an assigned issue before updating its work status.
            Status updates will be enabled after backend integration.
          </p>
        </div>
      </div>
    </>
  );

  const renderResolution = () => (
    <>
      <div className="td-heading">
        <div>
          <h2>Submit Resolution</h2>
          <p>Submit work completion details to the coordinator.</p>
        </div>
      </div>

      <div className="td-panel">
        <div className="td-empty">
          <span>✅</span>
          <h3>No active job available</h3>
          <p>
            Once you complete an assigned task, you can submit its
            resolution details and supporting evidence here.
          </p>
        </div>
      </div>
    </>
  );

  const renderWorkHistory = () => (
    <>
      <div className="td-heading">
        <div>
          <h2>Work History</h2>
          <p>Review your previously completed assignments.</p>
        </div>
      </div>

      <div className="td-panel">
        <div className="td-empty">
          <span>📁</span>
          <h3>No work history available</h3>
          <p>
            Your completed assignments will be displayed here once
            the backend is connected.
          </p>
        </div>
      </div>
    </>
  );

  const renderProfile = () => (
    <>
      <div className="td-heading">
        <div>
          <h2>My Profile</h2>
          <p>View your technician account information.</p>
        </div>
      </div>

      <div className="td-panel td-profile-panel">
        <div className="td-profile-header">
          <div className="td-profile-avatar">
            {technicianName.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3>{technicianName}</h3>
            <span>Technician</span>
          </div>
        </div>

        <div className="td-profile-info">
          <div>
            <label>Name</label>
            <p>{technicianName}</p>
          </div>

          <div>
            <label>Email</label>
            <p>{user.email || "Not available"}</p>
          </div>

          <div>
            <label>Role</label>
            <p>{user.role || "TECHNICIAN"}</p>
          </div>
        </div>
      </div>
    </>
  );

  const renderPage = () => {
    switch (activeMenu) {
      case "Dashboard":
        return renderDashboard();
      case "My Assigned Issues":
        return renderAssignedIssues();
      case "Job Details":
        return renderJobDetails();
      case "Update Work Status":
        return renderUpdateStatus();
      case "Submit Resolution":
        return renderResolution();
      case "Work History":
        return renderWorkHistory();
      case "My Profile":
        return renderProfile();
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="td-app">

      {/* SIDEBAR */}
      <aside className="td-sidebar">

        <div className="td-logo">
          <span>🌊</span>
          <div>
            <h2>AquaSentinel</h2>
            <small>Technician Portal</small>
          </div>
        </div>

        <p className="td-menu-title">WORKSPACE</p>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`td-nav-link ${
                activeMenu === item.name ? "active" : ""
              }`}
              onClick={() => setActiveMenu(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <button className="td-logout" onClick={handleLogout}>
          <span>🚪</span>
          Logout
        </button>

      </aside>

      {/* MAIN CONTENT */}
      <main className="td-main">

        <header className="td-topbar">
          <div>
            <h2>{activeMenu}</h2>
            <p>AquaSentinel Water Management System</p>
          </div>

          <div className="td-user">
            <div className="td-user-avatar">
              {technicianName.charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>{technicianName}</strong>
              <small>Technician</small>
            </div>
          </div>
        </header>

        <section className="td-content">
          {renderPage()}

          <footer>
            © 2026 AquaSentinel | Technician Portal
          </footer>
        </section>

      </main>
    </div>
  );
}

export default TechnicianDashboard;