
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const logout = () => {
    navigate("/");
  };

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <div className="dash-brand">
          <span>N</span> NEXORA
        </div>

        <p className="menu-title">MENU</p>

        <div className="menu-item active">⌂ Dashboard</div>
        <div className="menu-item">◈ Analytics</div>
        <div className="menu-item">▣ Projects</div>
        <div className="menu-item">⚙ Settings</div>

        <button className="logout-btn" onClick={logout}>
          ↪ Logout
        </button>
      </aside>

      <main className="dashboard-main">

        <header className="dash-header">
          <div>
            <p className="dash-date">YOUR PERSONAL WORKSPACE</p>
            <h2>Dashboard</h2>
          </div>

          <div className="profile">
            <div className="avatar">K</div>
            <div>
              <strong>Welcome!</strong>
              <p>Administrator</p>
            </div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span>GOOD TO SEE YOU ✨</span>
            <h1>Welcome to NEXORA.</h1>
            <p>Your journey to something extraordinary starts here.</p>
          </div>
          <div className="banner-symbol">N</div>
        </section>

        <section className="stats-grid">

          <div className="stat-card">
            <span>◈</span>
            <p>Total Projects</p>
            <h2>12</h2>
            <small>+2 this month</small>
          </div>

          <div className="stat-card">
            <span>✓</span>
            <p>Completed Tasks</p>
            <h2>28</h2>
            <small>Great progress!</small>
          </div>

          <div className="stat-card">
            <span>◷</span>
            <p>Hours Worked</p>
            <h2>64</h2>
            <small>Keep going!</small>
          </div>

        </section>

        <section className="activity-card">
          <h2>Recent Activity</h2>

          <div className="activity-item">
            <span className="activity-icon">✓</span>
            <div>
              <strong>Login Successful</strong>
              <p>Welcome to your NEXORA workspace.</p>
            </div>
            <small>Just now</small>
          </div>

          <div className="activity-item">
            <span className="activity-icon">◈</span>
            <div>
              <strong>Workspace Created</strong>
              <p>Your personal dashboard is ready.</p>
            </div>
            <small>Today</small>
          </div>
        </section>

      </main>
    </div>
  );
}

export default Dashboard;
