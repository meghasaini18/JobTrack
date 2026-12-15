
import Sidebar from "./Sidebar";

function DashboardLayout({ children }) {
  return (
    <div className="dashboard-container">
      <Sidebar />

      <main className="main-content">
        {children}
      </main>
    </div>
  );
}

export default DashboardLayout;
