
import React, { useMemo, useState } from "react";
import "./CoordinatorDashboard.css";

const initialReports = [
  {
    id: "WS101",
    type: "Pipe Leakage",
    location: "Benz Circle, Vijayawada",
    description: "Continuous water leakage from underground pipe.",
    observedAt: "2026-12-18T09:30",
    date: "18 Dec 2026",
    priority: "High",
    status: "OPEN",
    technician: "",
    targetDate: "",
    verified: false,
    duplicateOf: "",
    notes: "",
    evidence: "",
    reopenCount: 0,
    history: ["Report submitted"],
    feedback: "",
  },
  {
    id: "WS102",
    type: "Public Tap Leakage",
    location: "Governorpet, Vijayawada",
    description: "Public tap is leaking continuously.",
    observedAt: "2026-12-18T10:00",
    date: "18 Dec 2026",
    priority: "Medium",
    status: "ASSIGNED",
    technician: "Ramesh",
    targetDate: "2026-12-20",
    verified: true,
    duplicateOf: "",
    notes: "",
    evidence: "",
    reopenCount: 0,
    history: ["Report submitted", "Verified", "Assigned to Ramesh"],
    feedback: "",
  },
  {
    id: "WS103",
    type: "Tank Overflow",
    location: "Patamata, Vijayawada",
    description: "Water tank overflowing near residential area.",
    observedAt: "2026-12-17T08:00",
    date: "17 Dec 2026",
    priority: "High",
    status: "IN_PROGRESS",
    technician: "Suresh",
    targetDate: "2026-12-19",
    verified: true,
    duplicateOf: "",
    notes: "",
    evidence: "",
    reopenCount: 0,
    history: ["Report submitted", "Verified", "Assigned to Suresh", "Accepted", "Inspecting", "Repair started"],
    feedback: "",
  },
  {
    id: "WS104",
    type: "Pipe Damage",
    location: "Moghalrajpuram, Vijayawada",
    description: "Damaged water supply pipe.",
    observedAt: "2026-12-16T11:00",
    date: "16 Dec 2026",
    priority: "Low",
    status: "RESOLVED",
    technician: "Kiran",
    targetDate: "2026-12-18",
    verified: true,
    duplicateOf: "",
    notes: "Damaged pipe repaired and leakage stopped.",
    evidence: "repair-photo.jpg",
    reopenCount: 0,
    history: ["Report submitted", "Verified", "Assigned to Kiran", "Accepted", "Inspecting", "Repair completed", "Resolution verified"],
    feedback: "Satisfied",
  },
  {
    id: "WS105",
    type: "Water Leakage",
    location: "Labbipet, Vijayawada",
    description: "Water leaking from roadside pipeline.",
    observedAt: "2026-12-15T14:00",
    date: "15 Dec 2026",
    priority: "High",
    status: "OPEN",
    technician: "",
    targetDate: "",
    verified: false,
    duplicateOf: "",
    notes: "",
    evidence: "",
    reopenCount: 1,
    history: ["Report submitted", "Previously resolved", "Reopened by coordinator"],
    feedback: "",
  },
];

const technicians = ["Ramesh", "Suresh", "Kiran", "Arjun"];

const statuses = [
  "ACCEPTED",
  "INSPECTING",
  "IN_PROGRESS",
  "RESOLVED",
];

function CoordinatorDashboard() {
  const [reports, setReports] = useState(initialReports);
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedReport, setSelectedReport] = useState(null);
  const [showAssign, setShowAssign] = useState(false);
  const [technician, setTechnician] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [duplicateTarget, setDuplicateTarget] = useState({});
  const [triagePriority, setTriagePriority] = useState("Medium");

  const today = new Date().toISOString().slice(0, 10);

  const updateReport = (id, changes, historyMessage) => {
    setReports((previous) =>
      previous.map((report) =>
        report.id === id
          ? {
              ...report,
              ...changes,
              history: historyMessage
                ? [...report.history, historyMessage]
                : report.history,
            }
          : report
      )
    );
  };

  const totalReports = reports.length;

  const pendingReports = reports.filter(
    (r) => ["OPEN", "ASSIGNED", "ACCEPTED", "INSPECTING", "IN_PROGRESS"].includes(r.status)
  ).length;

  const resolvedReports = reports.filter(
    (r) => r.status === "RESOLVED"
  ).length;

  const highPriority = reports.filter(
    (r) => r.priority === "High" && r.status !== "RESOLVED" && !r.duplicateOf
  ).length;

  const unverified = reports.filter(
    (r) => !r.verified && !r.duplicateOf
  ).length;

  const overdueReports = reports.filter(
    (r) =>
      r.priority === "High" &&
      r.targetDate &&
      r.targetDate < today &&
      r.status !== "RESOLVED" &&
      !r.duplicateOf
  );

  const duplicates = reports.filter((r) => r.duplicateOf);

  const filteredReports = useMemo(() => {
    return reports.filter((r) => {
      const query = search.toLowerCase();

      const matchesSearch =
        r.id.toLowerCase().includes(query) ||
        r.type.toLowerCase().includes(query) ||
        r.location.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || r.status === statusFilter;

      return matchesSearch && matchesStatus && !r.duplicateOf;
    });
  }, [reports, search, statusFilter]);

  const openAssignment = (report) => {
    setSelectedReport(report);
    setTechnician(report.technician || "");
    setDueDate(report.targetDate || "");
    setShowAssign(true);
  };

  const assignTechnician = (e) => {
    e.preventDefault();

    if (!selectedReport || !technician || !dueDate) return;

    updateReport(
      selectedReport.id,
      {
        technician,
        targetDate: dueDate,
        status: "ASSIGNED",
      },
      `Assigned to ${technician}, target date ${dueDate}`
    );

    setShowAssign(false);
    setSelectedReport(null);
  };

  const verifyReport = (report) => {
    updateReport(
      report.id,
      { verified: true },
      "Report verified by coordinator"
    );
  };

  const setPriority = (id, priority) => {
    updateReport(
      id,
      { priority },
      `Priority changed to ${priority}`
    );
  };

  const markDuplicate = (report) => {
    const target = duplicateTarget[report.id];

    if (!target || target === report.id) {
      alert("Select a valid original report.");
      return;
    }

    const canonical = reports.find(
      (r) => r.id === target && !r.duplicateOf
    );

    if (!canonical) {
      alert("Please select a valid canonical report.");
      return;
    }

    updateReport(
      report.id,
      { duplicateOf: target },
      `Marked as duplicate of ${target}`
    );

    setDuplicateTarget((previous) => ({
      ...previous,
      [report.id]: "",
    }));
  };

  const reopenReport = (report) => {
    const confirmed = window.confirm(
      `Reopen ${report.id}? Previous history will be retained.`
    );

    if (!confirmed) return;

    updateReport(
      report.id,
      {
        status: "OPEN",
        reopenCount: report.reopenCount + 1,
        technician: "",
        targetDate: "",
        notes: "",
        evidence: "",
        verified: true,
      },
      `Reopened by coordinator (Reopen #${report.reopenCount + 1})`
    );
  };

  const issueCategories = [
    "Pipe Leakage",
    "Public Tap Leakage",
    "Tank Overflow",
    "Pipe Damage",
    "Water Leakage",
  ];

  const calculateResponseTime = () => {
    const completed = reports.filter(
      (r) => r.status === "RESOLVED"
    );

    if (!completed.length) return "N/A";

    const durations = completed.map((r) => {
      const start = new Date(r.observedAt).getTime();
      const end = new Date(
        r.history.length ? r.date : r.date
      ).getTime();

      return Math.max(0, (end - start) / 3600000);
    });

    durations.sort((a, b) => a - b);

    const middle = Math.floor(durations.length / 2);

    const median =
      durations.length % 2
        ? durations[middle]
        : (durations[middle - 1] + durations[middle]) / 2;

    return `${median.toFixed(1)} hours`;
  };

  const closureRate = totalReports
    ? ((resolvedReports / totalReports) * 100).toFixed(1)
    : 0;

  const menuItems = [
    ["Dashboard", "▦"],
    ["All Reports", "▤"],
    ["Issue Triage", "◈"],
    ["Duplicate Reports", "⧉"],
    ["Technician Management", "♙"],
    ["Work Assignments", "⇄"],
    ["Resolution Review", "✓"],
    ["Reopened Issues", "↻"],
    ["Issue Map", "⌖"],
    ["Analytics & Reports", "▥"],
    ["Notifications", "♧"],
  ];

  const renderReportsTable = (list, showAssignButton = true) => (
    <div className="cd-table-wrap">
      <table className="cd-table">
        <thead>
          <tr>
            <th>REPORT ID</th>
            <th>ISSUE TYPE</th>
            <th>LOCATION</th>
            <th>PRIORITY</th>
            <th>STATUS</th>
            <th>TECHNICIAN</th>
            <th>ACTION</th>
          </tr>
        </thead>
        <tbody>
          {list.map((r) => (
            <tr key={r.id}>
              <td className="cd-report-id">{r.id}</td>
              <td>{r.type}</td>
              <td>{r.location}</td>
              <td>
                <select
                  className={`cd-priority ${r.priority.toLowerCase()}`}
                  value={r.priority}
                  onChange={(e) => setPriority(r.id, e.target.value)}
                >
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </td>
              <td>
                <span className={`cd-status ${r.status.toLowerCase()}`}>
                  {r.status.replace("_", " ")}
                </span>
              </td>
              <td>{r.technician || "Not Assigned"}</td>
              <td>
                <button
                  className="cd-small-btn"
                  onClick={() => setSelectedReport(r)}
                >
                  Details
                </button>
                {showAssignButton && r.status !== "RESOLVED" && (
                  <button
                    className="cd-small-btn"
                    onClick={() => openAssignment(r)}
                  >
                    {r.technician ? "Reassign" : "Assign"}
                  </button>
                )}
              </td>
            </tr>
          ))}
          {list.length === 0 && (
            <tr>
              <td colSpan="7" className="cd-empty">
                No reports found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  const renderDashboard = () => (
    <>
      <div className="cd-heading">
        <div>
          <h2>Dashboard Overview</h2>
          <p>Monitor and manage water loss complaints.</p>
        </div>
          <span className="cd-date">{new Date().toLocaleDateString("en-IN")}</span>
      </div>

      <div className="cd-stats">
        <div className="cd-stat blue">
          <span>Total Reports</span>
          <h2>{totalReports}</h2>
          <small>All submitted complaints</small>
        </div>
        <div className="cd-stat yellow">
          <span>Pending Reports</span>
          <h2>{pendingReports}</h2>
          <small>Awaiting completion</small>
        </div>
        <div className="cd-stat green">
          <span>Resolved Issues</span>
          <h2>{resolvedReports}</h2>
          <small>Completed reports</small>
        </div>
        <div className="cd-stat red">
          <span>High Priority</span>
          <h2>{highPriority}</h2>
          <small>Require attention</small>
        </div>
      </div>

      {overdueReports.length > 0 && (
        <div className="cd-alert">
          <strong>⚠ High-priority response alert</strong>
          <p>
            {overdueReports.length} high-priority report(s) have exceeded
            their target date.
          </p>
          <button onClick={() => setActiveMenu("Notifications")}>
            View Alerts
          </button>
        </div>
      )}

      <div className="cd-quick-actions">
        <button onClick={() => setActiveMenu("All Reports")}>View All Reports</button>
        <button onClick={() => setActiveMenu("Issue Triage")}>Review Issues</button>
        <button onClick={() => setActiveMenu("Work Assignments")}>Assign Technician</button>
      </div>

      <section className="cd-panel">
        <div className="cd-panel-heading">
          <div>
            <h3>Recent Water Loss Reports</h3>
            <p>Latest submitted complaints.</p>
          </div>
          <button className="cd-outline-btn" onClick={() => setActiveMenu("All Reports")}>
            View All
          </button>
        </div>
        {renderReportsTable(filteredReports.slice(0, 5))}
      </section>

      <div className="cd-bottom-grid">
        <div className="cd-panel">
          <h3>Issue Triage</h3>
          <p>{unverified} reports are awaiting verification.</p>
          <button onClick={() => setActiveMenu("Issue Triage")}>Review Reports →</button>
        </div>
        <div className="cd-panel">
          <h3>Duplicate Management</h3>
          <p>{duplicates.length} duplicate reports identified.</p>
          <button onClick={() => setActiveMenu("Duplicate Reports")}>Manage Duplicates →</button>
        </div>
        <div className="cd-panel">
          <h3>Service Performance</h3>
          <p>Closure rate: {closureRate}%</p>
          <button onClick={() => setActiveMenu("Analytics & Reports")}>View Analytics →</button>
        </div>
      </div>
    </>
  );

  const renderTriage = () => (
    <section className="cd-panel">
      <div className="cd-panel-heading">
        <div>
          <h3>Issue Triage & Verification</h3>
          <p>Validate reports and assign priority.</p>
        </div>
      </div>

      {reports.filter((r) => !r.verified && !r.duplicateOf).map((r) => (
        <div className="cd-review-card" key={r.id}>
          <div>
            <h4>{r.id} - {r.type}</h4>
            <p>{r.description}</p>
            <small>Location: {r.location}</small>
          </div>
          <div className="cd-review-actions">
            <select
              value={r.priority}
              onChange={(e) => setPriority(r.id, e.target.value)}
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
            <button onClick={() => verifyReport(r)}>Verify Report</button>
          </div>
        </div>
      ))}

      {unverified === 0 && <p className="cd-empty">All reports have been verified.</p>}
    </section>
  );

  const renderDuplicates = () => (
    <section className="cd-panel">
      <h3>Duplicate Report Management</h3>
      <p>Link duplicate reports to their original canonical issue.</p>

      {reports.filter((r) => !r.duplicateOf && r.status !== "RESOLVED").map((r) => (
        <div className="cd-review-card" key={r.id}>
          <div>
            <h4>{r.id} - {r.type}</h4>
            <p>{r.location}</p>
          </div>
          <div className="cd-review-actions">
            <select
              value={duplicateTarget[r.id] || ""}
              onChange={(e) =>
                setDuplicateTarget((previous) => ({
                  ...previous,
                  [r.id]: e.target.value,
                }))
              }
            >
              <option value="">Select original report</option>
              {reports
                .filter((item) => item.id !== r.id && !item.duplicateOf)
                .map((item) => (
                  <option value={item.id} key={item.id}>
                    {item.id} - {item.type}
                  </option>
                ))}
            </select>
            <button onClick={() => markDuplicate(r)}>Link Duplicate</button>
          </div>
        </div>
      ))}

      <h3 className="cd-subheading">Linked Duplicate Reports</h3>
      {duplicates.map((r) => (
        <div className="cd-review-card" key={r.id}>
          <div>
            <h4>{r.id}</h4>
            <p>Linked to canonical issue: {r.duplicateOf}</p>
          </div>
          <span className="cd-status assigned">DUPLICATE</span>
        </div>
      ))}

      {duplicates.length === 0 && <p className="cd-empty">No duplicates linked.</p>}
    </section>
  );

  const renderAssignments = () => (
    <section className="cd-panel">
      <h3>Work Assignments</h3>
      <p>Assign technicians and set target completion dates.</p>
      {renderReportsTable(
        reports.filter((r) => !r.duplicateOf && r.status !== "RESOLVED")
      )}
    </section>
  );

  const renderTechnicians = () => (
    <section className="cd-panel">
      <h3>Technician Management</h3>
      <p>View technician workload and assigned jobs.</p>
      <div className="cd-technician-grid">
        {technicians.map((name) => {
          const assigned = reports.filter(
            (r) => r.technician === name && r.status !== "RESOLVED"
          );
          return (
            <div className="cd-technician-card" key={name}>
              <div className="cd-avatar">{name.charAt(0)}</div>
              <h4>{name}</h4>
              <p>{assigned.length} Active Work Orders</p>
              {assigned.map((r) => (
                <small key={r.id}>{r.id} - {r.status}</small>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );

  const renderResolution = () => (
    <section className="cd-panel">
      <h3>Resolution Review</h3>
      <p>Review repair notes and evidence submitted by technicians.</p>
      {reports.filter((r) => r.status === "RESOLVED").map((r) => (
        <div className="cd-review-card" key={r.id}>
          <div>
            <h4>{r.id} - {r.type}</h4>
            <p>Technician: {r.technician}</p>
            <p>Repair notes: {r.notes || "No notes submitted"}</p>
            <p>Evidence: {r.evidence || "No evidence submitted"}</p>
          </div>
          <button onClick={() => setSelectedReport(r)}>View History</button>
        </div>
      ))}
      {resolvedReports === 0 && <p className="cd-empty">No resolved reports.</p>}
    </section>
  );

  const renderReopened = () => (
    <section className="cd-panel">
      <h3>Reopened Issues</h3>
      <p>Previously resolved reports that were reopened.</p>
      {reports.filter((r) => r.reopenCount > 0).map((r) => (
        <div className="cd-review-card" key={r.id}>
          <div>
            <h4>{r.id} - {r.type}</h4>
            <p>{r.location}</p>
            <p>Reopen count: {r.reopenCount}</p>
            <span className={`cd-status ${r.status.toLowerCase()}`}>{r.status}</span>
          </div>
          <button onClick={() => setSelectedReport(r)}>View History</button>
        </div>
      ))}
    </section>
  );

  const renderMap = () => (
    <section className="cd-panel">
      <h3>Issue Location Overview</h3>
      <p>Reported issue locations and their current status.</p>
      <div className="cd-location-list">
        {reports.filter((r) => !r.duplicateOf).map((r) => (
          <div className="cd-location-item" key={r.id}>
            <span className="cd-map-pin">📍</span>
            <div>
              <strong>{r.location}</strong>
              <p>{r.id} · {r.type}</p>
            </div>
            <span className={`cd-status ${r.status.toLowerCase()}`}>
              {r.status.replace("_", " ")}
            </span>
          </div>
        ))}
      </div>
      <p className="cd-note">
        Connect a map provider such as Google Maps or OpenStreetMap to display
        actual geographic pins.
      </p>
    </section>
  );

  const renderAnalytics = () => {
    const activeReports = reports.filter((r) => !r.duplicateOf);
    const categoryCounts = issueCategories.map((category) => ({
      category,
      count: activeReports.filter((r) => r.type === category).length,
    }));

    const locationCounts = {};
    activeReports.forEach((r) => {
      locationCounts[r.location] = (locationCounts[r.location] || 0) + 1;
    });

    return (
      <>
        <div className="cd-stats">
          <div className="cd-stat blue">
            <span>Total Reports</span>
            <h2>{activeReports.length}</h2>
          </div>
          <div className="cd-stat green">
            <span>Closure Rate</span>
            <h2>{closureRate}%</h2>
          </div>
          <div className="cd-stat yellow">
            <span>Median Response Time</span>
            <h2>{calculateResponseTime()}</h2>
          </div>
          <div className="cd-stat red">
            <span>Repeat Locations</span>
            <h2>{Object.values(locationCounts).filter((n) => n > 1).length}</h2>
          </div>
        </div>

        <section className="cd-panel">
          <h3>Issue Category Analysis</h3>
          {categoryCounts.map((item) => (
            <div className="cd-bar-item" key={item.category}>
              <div>
                <span>{item.category}</span>
                <strong>{item.count}</strong>
              </div>
              <div className="cd-bar-track">
                <div
                  className="cd-bar-fill"
                  style={{
                    width: `${activeReports.length ? (item.count / activeReports.length) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </section>

        <section className="cd-panel">
          <h3>Repeat Locations</h3>
          {Object.entries(locationCounts).map(([location, count]) => (
            <div className="cd-location-item" key={location}>
              <span>{location}</span>
              <strong>{count} report(s)</strong>
            </div>
          ))}
        </section>
      </>
    );
  };

  const renderNotifications = () => (
    <section className="cd-panel">
      <h3>Notifications & Alerts</h3>
      <p>Important reports requiring coordinator attention.</p>
      {overdueReports.map((r) => (
        <div className="cd-alert" key={r.id}>
          <strong>High-priority report overdue: {r.id}</strong>
          <p>{r.type} at {r.location}</p>
          <p>Target date: {r.targetDate}</p>
          <button onClick={() => openAssignment(r)}>Assign / Reassign</button>
        </div>
      ))}
      {overdueReports.length === 0 && (
        <p className="cd-empty">No overdue high-priority reports.</p>
      )}
    </section>
  );

  const pageContent = {
    Dashboard: renderDashboard,
    "All Reports": () => (
      <section className="cd-panel">
        <h3>All Reports</h3>
        <div className="cd-filters">
          <input
            placeholder="Search report ID, issue or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option>All</option>
            {["OPEN", "ASSIGNED", "ACCEPTED", "INSPECTING", "IN_PROGRESS", "RESOLVED"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        {renderReportsTable(filteredReports)}
      </section>
    ),
    "Issue Triage": renderTriage,
    "Duplicate Reports": renderDuplicates,
    "Technician Management": renderTechnicians,
    "Work Assignments": renderAssignments,
    "Resolution Review": renderResolution,
    "Reopened Issues": renderReopened,
    "Issue Map": renderMap,
    "Analytics & Reports": renderAnalytics,
    Notifications: renderNotifications,
  };

  return (
    <div className="cd-app">
      <aside className="cd-sidebar">
        <div className="cd-logo">
          <span>💧</span>
          <div>
            <h2>AquaSentinel</h2>
            <small>Water Management</small>
          </div>
        </div>

        <p className="cd-menu-title">MAIN MENU</p>
        <nav>
          {menuItems.map(([name, icon]) => (
            <button
              key={name}
              className={`cd-nav-link ${activeMenu === name ? "active" : ""}`}
              onClick={() => setActiveMenu(name)}
            >
              <span>{icon}</span>{name}
              {name === "Notifications" && overdueReports.length > 0 && (
                <b className="cd-nav-count">{overdueReports.length}</b>
              )}
            </button>
          ))}
        </nav>

        <button className="cd-logout" onClick={() => window.location.href = "/"}>
          ⇥ Logout
        </button>
      </aside>

      <main className="cd-main">
        <header className="cd-topbar">
          <div>
            <h2>{activeMenu}</h2>
            <p>AquaSentinel / Service Coordinator</p>
          </div>
          <div className="cd-user">
            <span className="cd-user-avatar">SC</span>
            <div>
              <strong>Service Coordinator</strong>
              <small>Coordinator</small>
            </div>
          </div>
        </header>

        <div className="cd-content">
          {pageContent[activeMenu]?.()}
          <footer>© 2026 AquaSentinel | Water Intelligence & Monitoring</footer>
        </div>
      </main>

      {/* ASSIGNMENT MODAL */}
      {showAssign && selectedReport && (
        <div className="cd-modal-overlay">
          <div className="cd-modal">
            <button className="cd-close" onClick={() => setShowAssign(false)}>×</button>
            <h2>Assign Technician</h2>
            <p>{selectedReport.id} - {selectedReport.type}</p>
            <form onSubmit={assignTechnician}>
              <label>Technician</label>
              <select
                value={technician}
                onChange={(e) => setTechnician(e.target.value)}
                required
              >
                <option value="">Select Technician</option>
                {technicians.map((t) => <option key={t}>{t}</option>)}
              </select>
              <label>Target Completion Date</label>
              <input
                type="date"
                min={today}
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                required
              />
              <button type="submit">Confirm Assignment</button>
            </form>
          </div>
        </div>
      )}

      {/* REPORT DETAILS AND HISTORY */}
      {selectedReport && !showAssign && (
        <div className="cd-modal-overlay">
          <div className="cd-modal cd-details-modal">
            <button className="cd-close" onClick={() => setSelectedReport(null)}>×</button>
            <h2>Report Details</h2>
            <h3>{selectedReport.id} - {selectedReport.type}</h3>
            <p>{selectedReport.description}</p>
            <p><strong>Location:</strong> {selectedReport.location}</p>
            <p><strong>Priority:</strong> {selectedReport.priority}</p>
            <p><strong>Status:</strong> {selectedReport.status}</p>
            <p><strong>Technician:</strong> {selectedReport.technician || "Not assigned"}</p>
            <p><strong>Reopen count:</strong> {selectedReport.reopenCount}</p>

            <h3 className="cd-subheading">Issue History</h3>
            <ul className="cd-history">
              {selectedReport.history.map((entry, index) => (
                <li key={index}>{entry}</li>
              ))}
            </ul>

            {selectedReport.status === "RESOLVED" && (
              <button
                className="cd-reopen-btn"
                onClick={() => {
                  reopenReport(selectedReport);
                  setSelectedReport(null);
                }}
              >
                Reopen Issue
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default CoordinatorDashboard;
