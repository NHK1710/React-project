import "./App.css";
function App() {
  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">React<span>Lab</span></h2>

        <p className="menu-title">MENU</p>

        <div className="menu-item active">
          ◈ Dashboard
        </div>

        <div className="menu-item">
          ◷ Activity
        </div>

        <div className="menu-item">
          ⚙ Settings
        </div>

        <div className="profile">
          <div className="avatar">S</div>
          <div>
            <h4>Sarhan</h4>
            <p>Student</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <p className="greeting">WELCOME BACK</p>
            <h1>Dashboard</h1>
            <p className="subtitle">
              Here is your activity overview.
            </p>
          </div>

          <div className="status">
            <span className="status-dot"></span>
            System Online
          </div>
        </header>

        {/* Statistics */}
        <section className="stats-grid">

          <div className="stat-card blue">
            <p>Total Points</p>
            <h2>1,250</h2>
            <span>+12% this week</span>
          </div>

          <div className="stat-card purple">
            <p>Total Actions</p>
            <h2>24</h2>
            <span>Actions completed</span>
          </div>

          <div className="stat-card green">
            <p>Current Score</p>
            <h2>85</h2>
            <span>Keep improving</span>
          </div>

          <div className="stat-card orange">
            <p>Active Days</p>
            <h2>7</h2>
            <span>This week</span>
          </div>

        </section>

        {/* Main Dashboard Panels */}
        <section className="content-grid">

          <div className="panel">
            <div className="panel-heading">
              <div>
                <h3>User Profile</h3>
                <p>Your personal information</p>
              </div>
              <span className="icon">👤</span>
            </div>

            <div className="user-info">
              <div className="big-avatar">S</div>

              <div>
                <h2>Sarhan Shaikh</h2>
                <p>React Developer Intern</p>
              </div>
            </div>

            <div className="profile-details">
              <div>
                <span>Username</span>
                <strong>sarhan</strong>
              </div>

              <div>
                <span>Level</span>
                <strong>Beginner</strong>
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-heading">
              <div>
                <h3>Activity Information</h3>
                <p>Your recent activities</p>
              </div>
              <span className="icon">◷</span>
            </div>

            <div className="activity-item">
              <div className="activity-icon">✓</div>
              <div>
                <h4>Dashboard created</h4>
                <p>React project started</p>
              </div>
            </div>

            <div className="activity-item">
              <div className="activity-icon">+</div>
              <div>
                <h4>Points earned</h4>
                <p>Completed a task</p>
              </div>
            </div>

            <div className="activity-item">
              <div className="activity-icon">↗</div>
              <div>
                <h4>Activity updated</h4>
                <p>Dashboard information</p>
              </div>
            </div>
          </div>

        </section>

        {/* Current State Values */}
        <section className="panel state-panel">
          <div className="panel-heading">
            <div>
              <h3>Current State Values</h3>
              <p>React state information</p>
            </div>

            <span className="state-badge">STATE MONITOR</span>
          </div>

          <div className="state-grid">
            <div>
              <span>Counter</span>
              <h2>0</h2>
            </div>

            <div>
              <span>Username</span>
              <h2>Sarhan</h2>
            </div>

            <div>
              <span>Score</span>
              <h2>85</h2>
            </div>

            <div>
              <span>Action Count</span>
              <h2>0</h2>
            </div>
          </div>
        </section>

        <footer>
          ReactLab Dashboard © 2026
        </footer>

      </main>
    </div>
  );
}

export default App;
