
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ReporterDashboard.css';

function ReporterDashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [activeMenu, setActiveMenu] = useState('Dashboard');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleMenuClick = (menu) => {
    setActiveMenu(menu);

    if (menu === 'Report an Issue') {
      navigate('/submit-issue');
    }
  };

  return (
    <div className="reporter-layout">

      <aside className="reporter-sidebar">
        <div className="reporter-brand">
          <div className="brand-icon">💧</div>
          <div>
            <h2>AquaSentinel</h2>
            <p>Water Intelligence</p>
          </div>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-heading">MAIN MENU</p>

          {['Dashboard', 'Report an Issue', 'My Reports', 'Notifications'].map((menu, index) => (
            <button
              key={menu}
              className={`sidebar-link ${activeMenu === menu ? 'active' : ''}`}
              onClick={() => handleMenuClick(menu)}
            >
              <span>{['▦', '＋', '▤', '♧'][index]}</span>
              {menu}
            </button>
          ))}
        </div>

        <div className="sidebar-bottom">
          <p className="sidebar-heading">ACCOUNT</p>
          <button className="sidebar-link" onClick={handleLogout}>
            <span>↪</span>
            Logout
          </button>
        </div>

        <div className="sidebar-footer">
          <span>💧</span>
          <p>Making Every Drop Count</p>
        </div>
      </aside>

      <main className="reporter-main">

        <header className="reporter-topbar">
          <div>
            <h3>Dashboard Overview</h3>
            <p>Welcome to your AquaSentinel workspace.</p>
          </div>

          <div className="reporter-user">
            <div className="user-avatar">
              {(user.fullName || 'U').charAt(0).toUpperCase()}
            </div>
            <div className="user-details">
              <h4>{user.fullName || 'Reporter'}</h4>
              <p>Reporter Account</p>
            </div>
          </div>
        </header>

        <section className="reporter-welcome">
          <div className="welcome-content">
            <span className="welcome-label">
              AQUASENTINEL • REPORTER PORTAL
            </span>

            <h1>Hello, {user.fullName || 'Reporter'}!</h1>

            <p>
              Every report makes a difference. Help us identify
              and resolve water-related issues in your community.
            </p>

            <button
              className="report-button"
              onClick={() => navigate('/submit-issue')}
            >
              ＋ Report a Water Issue
            </button>
          </div>

          <div className="welcome-decoration">
            💧
          </div>
        </section>

        <section className="reporter-stats">
          {[
            { title: 'Total Reports', value: '0', note: 'All submitted reports', icon: '▤', color: 'blue' },
            { title: 'Pending', value: '0', note: 'Awaiting action', icon: '◷', color: 'orange' },
            { title: 'In Progress', value: '0', note: 'Currently being resolved', icon: '⚙', color: 'purple' },
            { title: 'Resolved', value: '0', note: 'Successfully completed', icon: '✓', color: 'green' }
          ].map((stat) => (
            <div className="stat-card" key={stat.title}>
              <div className={`stat-icon ${stat.color}`}>
                {stat.icon}
              </div>
              <div>
                <p>{stat.title}</p>
                <h2>{stat.value}</h2>
                <span>{stat.note}</span>
              </div>
            </div>
          ))}
        </section>

        <section className="reports-section">
          <div className="reports-header">
            <div>
              <h2>My Recent Reports</h2>
              <p>Keep track of your reported water issues.</p>
            </div>

            <button
              className="view-all-button"
              onClick={() => handleMenuClick('My Reports')}
            >
              View All Reports →
            </button>
          </div>

          <div className="empty-reports">
            <div className="empty-icon">📋</div>
            <h3>No Reports Yet</h3>
            <p>
              You haven't submitted any water issue reports yet.
              Submit your first report to help your community.
            </p>

            <button
              className="report-button secondary-report-button"
              onClick={() => navigate('/submit-issue')}
            >
              + Submit Your First Report
            </button>
          </div>
        </section>

        <footer className="reporter-footer">
          © 2026 AquaSentinel | Water Intelligence & Monitoring
        </footer>

      </main>
    </div>
  );
}

export default ReporterDashboard;
