
import "./App.css";

function App() {
  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">JobTrack</h2>

        <nav className="sidebar-nav">
          <a href="#" className="nav-link active">
            Dashboard
          </a>

          <a href="#" className="nav-link">
            Applications
          </a>

          <a href="#" className="nav-link">
            Calendar
          </a>

          <a href="#" className="nav-link">
            Analytics
          </a>

          <a href="#" className="nav-link">
            Settings
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Header */}
        <header className="dashboard-header">
          <div>
            <h1>Welcome to JobTrack</h1>
            <p>Track your job search journey.</p>
          </div>

          <button className="add-job-btn">
            + Add Application
          </button>
        </header>

        {/* Statistics Cards */}
        <section className="stats-container">

          <div className="stat-card">
            <h3>Total Applications</h3>
            <p>24</p>
          </div>

          <div className="stat-card">
            <h3>Interviews</h3>
            <p>5</p>
          </div>

          <div className="stat-card">
            <h3>Offers</h3>
            <p>2</p>
          </div>

          <div className="stat-card">
            <h3>Rejected</h3>
            <p>7</p>
          </div>

        </section>

        {/* Recent Applications */}
        <section className="applications-section">

          <div className="section-header">
            <h2>Recent Applications</h2>
            <button>View All</button>
          </div>

          <table className="applications-table">

            <thead>
              <tr>
                <th>Company</th>
                <th>Job Title</th>
                <th>Applied Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Google</td>
                <td>React Developer</td>
                <td>10 Dec 2026</td>
                <td><span className="status applied">Applied</span></td>
              </tr>

              <tr>
                <td>Microsoft</td>
                <td>Frontend Developer</td>
                <td>08 Dec 2026</td>
                <td><span className="status interview">Interview</span></td>
              </tr>

              <tr>
                <td>Amazon</td>
                <td>MERN Developer</td>
                <td>05 Dec 2026</td>
                <td><span className="status rejected">Rejected</span></td>
              </tr>
            </tbody>

          </table>

        </section>

      </main>
    </div>
  );
}

export default App;