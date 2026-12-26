
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

function DashboardLayout({applications, setApplications}) {
  return (
    <div className="dashboard-container">
      <Sidebar />

      <main className="main-content">
        <Outlet context={{applications, setApplications}} />
      </main>
    </div>
  );
}

export default DashboardLayout;
